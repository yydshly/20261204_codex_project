(() => {
  const entries={
    gap:["paper","1976年 · 统一高考已停多年"],
    leave:["field","从龙岩城区下乡 · 铜砵大队耕山队"],
    house:["field","耕山队的住处 · 楼下水牛、楼上住人"],
    harvest:["field","夏季双抢 · 收稻，再接着种"],
    carry:["field","把谷子从田里挑回队里"],
    canal:["field","农闲看水 · 守住水渠分岔口"],
    read:["field","守渠间隙 · 阅读伏尼契的《牛虻》"],
    six:["field","一本《牛虻》 · 在山里读了六遍"],
    rumor:["paper","1977年秋 · 山里传来恢复考试的消息"],
    policy:["paper","10月12日 · 国务院批转招生意见"],
    newspaper:["paper","1977年10月21日 · 《人民日报》第1版"],
    broadcast:["paper","报纸和广播 · 消息正式发布"],
    return:["paper","队里的知青 · 准备回城复习"],
    notice:["paper","11月5日 · 福建公布当年招生简章"],
    calendar:["study","公布简章到开考 · 四十来天"],
    classroom:["study","龙岩 · 中学给毕业生办复习班"],
    art:["study","11月 · 先试一次美术招生"],
    again:["study","美术没录取 · 继续准备普通高考"],
    science:["study","开始按母亲的意思准备理化"],
    switch:["study","后来选了文科 · 改复习史地"],
    form:["paper","11月17日 · 刘海峰填报名表"],
    brothers:["study","兄弟二人 · 同在龙岩应考"],
    subjects:["study","福建文科 · 两天考四门"],
    diary:["paper","12月17日 · 刘海峰考完写下随想"],
    choices:["paper","三项志愿 · 都是文史方向"],
    accepted:["study","录取结果 · 厦门大学历史系"],
    allocation:["paper","本人回忆 · 填了服从分配"],
    campus:["study","1978年春 · 到厦门大学读书"],
    two:["study","一人去厦门，一人留龙岩读书"],
    library:["study","大学图书馆 · 借得到更多书"],
    graduate:["study","硕士毕业后留校 · 做高等教育研究"],
    research:["study","从参加考试到研究科举与高考"],
    memory:["paper","1977年的报纸和考生的回忆"],
    next:["paper","下一篇 · 北大排出中文报纸样张"],
  };
  const cards=Object.fromEntries(Object.entries(entries).map(([state,[kind,title]])=>[state,[kind,title,"",""]]));

  function draw({panel,state,svg,move}){
    const ink="#405247", green="#748b68", grass="#b7c0a0", clay="#93674f";
    const pale="#e0e7d3", paper="#fbf1d8", bronze="#a28159", blue="#487583", rust="#9d5444";
    const root=svg(panel,"g",{class:"tour-liu-gaokao-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const box=(x,y,width,height,fill=paper,stroke=bronze,parent=root)=>
      svg(parent,"rect",{x,y,width,height,rx:2.5,fill,stroke});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function label(x,y,value,parent=root,small=false){
      const el=svg(parent,"text",{x,y,class:small?"tour-gaokao-small":"tour-gaokao-stage-text","text-anchor":"middle"});
      el.textContent=value;
    }
    function arrive(node,delay=0,x=0,y=10){
      move(node,[{opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"translate(0,0)"}],
        {duration:580,delay,fill:"both",easing:"ease-out"});
    }
    function trace(d,color=blue,delay=0){
      const piece=path(d,color,"none",root,2.1,{pathLength:1});
      move(piece,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1100,delay,fill:"both"});
    }
    function hill(){
      path("M16 114V96l42-33 35 15 52-31 46 27 42-16 91 34v22Z",green,pale);
      path("M16 119v-8l77-12 63 14 57-9 38 4 73-10v21",green,"#ced7b9");
    }
    function person(x,y,color,parent=root){
      dot(x,y,5,color,parent);
      path(`M${x-9} ${y+23}l3-13 6-4 7 4 2 13Z`,color,color,parent);
    }
    function document(x,y,w,h,{fill=paper,lines=true}={}){
      const g=group();
      box(x,y,w,h,fill,bronze,g);
      if(lines)for(let line=y+13;line<y+h-7;line+=10)path(`M${x+9} ${line}h${w-18}`,bronze,"none",g,1);
      return g;
    }
    function book(x,y){
      const g=group();
      path(`M${x} ${y}l51-6 13 9 13-9 49 6v44l-49-2-13 4-13-4-51 2Z`,ink,paper,g);
      path(`M${x+64} ${y+4}v44`,bronze,"none",g);
      for(const dx of [8,75])for(let dy=12;dy<37;dy+=9)path(`M${x+dx} ${y+dy}h40`,bronze,"none",g,1);
      return g;
    }
    function datedRow(values,{latest=values.length-1,y=87,spread=111}={}){
      const start=170-spread*(values.length-1)/2;
      path(`M${start} ${y}h${spread*(values.length-1)}`,green,"none",root,2);
      for(const [i,[date,note]] of values.entries()){
        const g=group(), x=start+i*spread;
        dot(x,y,i===latest?6:4,i===latest?rust:green,g);
        label(x,y-12,date,g);
        label(x,y+26,note,g,true);
        arrive(g,i*220);
      }
    }
    if(state==="gap"){
      datedRow([["1966年","统一招生考试中断"],["1976年","高中毕业下乡"]],{spread:135,y:93});
    }else if(state==="leave"||state==="return"){
      hill();
      const left=state==="leave"?"龙岩城区":"铜砵大队";
      const right=state==="leave"?"铜砵大队":"回到城区";
      label(58,127,left);
      label(283,127,right);
      trace("M83 105q64-28 82-16t84 16",clay,120);
      const walkers=group();
      person(194,76,green,walkers);
      if(state==="return")person(177,80,clay,walkers);
      arrive(walkers,180,-82,8);
    }else if(state==="house"){
      const g=group();
      box(97,61,144,77,"#d8c7a8",clay,g);
      path("M88 63l83-26 79 26Z",clay,"#ad8e6c",g);
      path("M98 102h142",clay,"none",g,3);
      path("M160 117q14-9 31-2l4-6 8 2 3 7m-40 1-3 11m27-12 3 12",ink,"none",g,2.2);
      box(122,82,42,12,paper,clay,g);
      label(275,87,"楼上住人",g,true);
      label(275,123,"楼下关牛",g,true);
      arrive(g);
    }else if(state==="harvest"||state==="carry"){
      hill();
      for(const y of [96,108,119])path(`M24 ${y}q137-27 289 0`,blue,"none",root,1.4);
      if(state==="harvest"){
        for(const [i,x] of [51,68,88,116,135,152,182,206,226,251,273].entries()){
          const plant=group();
          path(`M${x} 104l-1-25m1 14 8-8m-8 3-7-8`,green,"none",plant,1.9);
          dot(x-1,79,2.6,bronze,plant);
          move(plant,[{transform:"translateY(0)",opacity:1},{transform:"translateY(14px)",opacity:.35}],
            {duration:510,delay:i*95,fill:"both"});
        }
      }else{
        const worker=group();
        person(162,75,clay,worker);
        path("M115 82l97 9m-92-9v20m87-12v15",ink,"none",worker,2);
        path("M108 103h26l-4 15h-17Zm87 3h26l-4 15h-17Z",clay,"#c9ab7a",worker);
        arrive(worker,240,-89,4);
        label(174,146,"挑回队里");
      }
    }else if(state==="canal"||state==="read"||state==="six"){
      if(state==="canal"){
        hill();
        trace("M40 114q56-23 97-18t75-24 87-19",blue);
        trace("M139 96q47 17 103 22l57 3",blue,410);
        person(121,75,clay);
        label(183,146,"水渠岔口 · 示意");
      }else{
        arrive(book(52,59));
        label(113,137,"《牛虻》");
        if(state==="six"){
          for(let i=0;i<6;i++){
            const g=group(), x=203+i%3*35,y=75+Math.floor(i/3)*32;
            dot(x,y,10,green,g);
            const n=svg(g,"text",{x,y:y+4,class:"tour-gaokao-counter","text-anchor":"middle"});
            n.textContent=i+1;
            arrive(g,130*i+200);
          }
        }else{
          person(239,78,clay);
          path("M206 117q22-7 65 0",green);
          label(238,139,"看水间隙");
        }
      }
    }else if(state==="rumor"||state==="broadcast"){
      const radio=group();
      box(104,65,114,58,"#d7dfcf",green,radio);
      box(121,79,81,15,paper,ink,radio);
      for(const x of [132,144,156,168,180,192])path(`M${x} 82v8`,bronze,"none",radio,1);
      dot(174,107,7,clay,radio);
      path("M112 65l-16-20",ink,"none",radio);
      arrive(radio,60);
      trace("M228 86q11 13 0 26m10-31q18 19 0 37",green,350);
      label(170,148,state==="rumor"?"还在等正式消息":"报纸和电台正式发布");
    }else if(state==="policy"){
      datedRow([["自愿报名","扩大报考机会"],["统一考试","各地组织考试"],["择优录取","按招生规定选录"]],{spread:117,y:98});
    }else if(state==="newspaper"||state==="notice"||state==="next"){
      const page=document(43,50,254,85,{lines:false});
      const headline={
        newspaper:["人民日报","高等学校招生进行重大改革"],
        notice:["福建日报","福建省招生简章"],
        next:["1979年 · 北京大学","《汉字信息处理》样张"],
      }[state];
      label(168,76,headline[0],page);
      path("M55 87h227",rust,"none",page,1.6);
      label(168,109,headline[1],page);
      label(168,151,"版面示意");
      arrive(page);
    }else if(state==="calendar"){
      datedRow([["11月5日","福建公布简章"],["12月16、17日","参加考试"]],{spread:157,y:94});
    }else if(state==="classroom"){
      const board=group();
      box(71,49,197,59,green,ink,board);
      path("M84 68h140m-140 15h98m-98 12h124","#eef0dc","none",board,1.5);
      arrive(board);
      for(const [i,x] of [86,128,170,212,254].entries()){
        const student=group();
        person(x,117,i%2?clay:ink,student);
        arrive(student,180+i*100);
      }
    }else if(state==="art"||state==="again"){
      const work=document(62,51,120,82,{lines:false});
      path("M74 115l37-44 24 24 11-14 26 34Z",green,pale,work);
      arrive(work);
      const report=document(211,63,64,57);
      arrive(report,260);
      label(123,149,state==="art"?"素描写生":"11月 · 美术未录取");
      label(243,149,state==="art"?"文化课作文":"准备普通高考");
    }else if(state==="science"||state==="switch"){
      const first=document(42,65,107,57,{lines:false,fill:state==="science"?pale:paper});
      const second=document(189,65,107,57,{lines:false,fill:state==="switch"?pale:paper});
      label(96,99,"理化",first);
      label(243,99,"史地",second);
      arrive(first);
      if(state==="switch")trace("M152 91h32l-7-7m7 7-7 7",rust,80);
      arrive(second,210);
    }else if(state==="form"||state==="diary"||state==="choices"||state==="allocation"){
      const sheet=document(46,49,246,84,{lines:false});
      const rows={
        form:["报名日期 · 1977年11月17日","科类 · 文科"],
        diary:["1977年12月17日","成败在此一举"],
        choices:["一 · 福建师大中文系","二 · 福建师大历史系","三 · 厦大汉语言文学"],
        allocation:["当年招生意见 · 优先保证重点院校","报名时填服从分配 · 据刘海峰回忆"],
      }[state];
      for(const [i,line] of rows.entries())label(170,71+22*i,line,sheet);
      arrive(sheet);
      label(170,149,state==="diary"?"刘海峰随想录字句":"按回忆排版示意");
    }else if(state==="brothers"||state==="two"){
      const destinations=state==="brothers"?["龙岩应考","龙岩应考"]:["厦门大学历史系","龙岩师专"];
      for(const [i,name] of ["刘海峰","刘海平"].entries()){
        const x=94+153*i, card=group();
        box(x-62,55,124,77,i?pale:paper,bronze,card);
        person(x,70,i?green:clay,card);
        label(x,110,name,card);
        label(x,125,destinations[i],card,true);
        arrive(card,i*250);
      }
    }else if(state==="subjects"){
      for(const [i,name] of ["语文","数学","政治","史地"].entries()){
        const g=document(16+i*79,64,70,55,{lines:false,fill:pale});
        label(51+i*79,97,name,g);
        arrive(g,i*140);
      }
      label(169,145,"12月16、17日 · 福建文科");
    }else if(state==="accepted"||state==="campus"){
      const g=document(63,56,214,68,{lines:false});
      label(171,82,"厦门大学",g);
      label(171,109,state==="accepted"?"录取到历史系":"思明校区 · 七七级入学",g);
      arrive(g);
      label(169,150,state==="accepted"?"录取结果示意":"1978年春");
    }else if(state==="graduate"){
      datedRow([["读历史","厦门大学"],["硕士毕业","留校做高等教育研究"]],{spread:155,y:93});
    }else if(state==="library"||state==="research"||state==="memory"){
      arrive(book(33,63));
      arrive(book(182,63),210);
      label(96,148,state==="library"?"可借阅的书":state==="research"?"科举考试":"1977年的报纸");
      label(244,148,state==="library"?"读书与讨论":state==="research"?"现代招生考试":"刘海峰的回忆");
    }
  }

  window.tourLiuGaokaoStage={cards,draw};
})();
