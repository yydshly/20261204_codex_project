(() => {
  const cards = {
    handoff:["paper","上一站 · 从印出来的一页讲起"],
    textbooks:["road","开学之前 · 把课本送进山"],
    appointment:["paper","1980年 · 支月英考到泥洋小学"],
    bus:["road","首次进山 · 班车到观下村为止"],
    ascent:["road","观下村到泥洋小学 · 山路示意"],
    walk:["road","过了班车终点 · 仍有一段山路"],
    stone:["school","泥洋小学 · 石头房里的课堂"],
    stay:["school","泥洋 · 和当地老师一起带班"],
    window:["school","泥洋 · 用薄膜补上漏风的窗"],
    carry:["road","开学 · 老师把课本挑上山"],
    lesson:["school","泥洋 · 一起读语文、学算术"],
    arts:["school","泥洋 · 也教唱歌和画画"],
    lamp:["night","停电的夜里 · 点灯备课"],
    seat:["school","有些适龄孩子还没坐到课桌前"],
    help:["paper","泥洋 · 小强家一时交不起学费"],
    visit:["night","泥洋 · 打着手电去小红家走访"],
    enroll:["school","小红 · 十岁读一年级"],
    after:["paper","小红与小强 · 后来都考上大学"],
    option:["road","2012年 · 原拟去镇中心小学"],
    letter:["paper","白洋的家长 · 联名写信请老师"],
    families:["paper","从前的学生 · 后来成了家长"],
    baiyang:["road","2012年 · 顺山路去白洋教学点"],
    groups:["school","白洋 · 一位老师照看三个年级"],
    disc:["school","嗓子讲不动时 · 课件光盘接着放"],
    lunch:["school","家长不在 · 有时把孩子留下吃饭"],
    student:["school","白洋 · 二年级学生刘毅恒"],
    substitute:["school","李霞 · 从学生家长到代课老师"],
    "old-class":["school","白洋改建前 · 编织袋糊窗"],
    build:["school","白洋改建中 · 下课后搬砖运料"],
    "new-class":["school","白洋改建后 · 有了教学楼和操场"],
    follow:["road","支月英带青年教师胡祖涛去家访"],
    memory:["paper","2016年 · 支月英回望两代学生"],
    next:["road","下一篇 · 木里的山间邮路"],
  };

  function draw({panel,state,svg,move}) {
    const ink="#3d564b", shale="#6e776b", sage="#879d79", pale="#dce6cf";
    const clay="#975d46", wheat="#ad8b59", paper="#fbf0d8", blue="#527686", cream="#eadab6";
    const root=svg(panel,"g",{class:"tour-rural-teacher-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const rect=(x,y,width,height,fill=paper,stroke=wheat,parent=root)=>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:2.4});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function words(parent,x,y,value,{color=ink,size=16}={}) {
      svg(parent,"text",{x,y,fill:color,"font-size":size,"font-weight":650,"text-anchor":"middle"}).textContent=value;
    }
    const note=(text,color=ink)=>words(root,170,151,text,{size:13,color});
    function appear(node,delay=0,x=0,y=7) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:600,delay,easing:"ease-out"});
    }
    function track(d,color=clay,delay=0) {
      line(d,color,"none",root,1.25,{"stroke-dasharray":"4 5",opacity:.52});
      const active=line(d,color,"none",root,2,{pathLength:1});
      move(active,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1220,delay});
    }
    function hills(night=false) {
      const slopes=[
        ["M15 124v-18l46-31 33 13 56-42 49 30 42-23 84 51v20Z",night?"#516f68":"#c3d2b1"],
        ["M15 127v-7l58-22 29 11 56-25 37 12 49-19 81 26v24Z",night?"#405b56":pale],
      ];
      if(night)rect(14,42,312,92,"#334e50","#53706a");
      for(const [d,fill] of slopes)line(d,night?"#668274":sage,fill,root,1.05);
    }
    function volunteer(x,y,color=clay,parent=root,step=false) {
      const offset=group(parent,{transform:"translate("+x+" "+y+")"});
      const body=group(offset);
      dot(0,-15,5,color,body);
      line("M-8 2l3-10 5-1 5 2 3 9Z",color,color,body);
      line(step?"M-2 2l-3 8m7-8 7 6":"M-2 2v8m5-8v8",color,"none",body,1.8);
      return body;
    }
    function walk(d,{lantern=false,pole=false,pair=false}={}) {
      const road=line(d,lantern?"#d6b579":clay,"none",root,2.1,{"stroke-dasharray":"4 5"});
      const person=group(root,{"data-mountain-travel":state});
      const body=volunteer(0,0,clay,person,true);
      if(lantern)line("M6-10l27-5v13Z","#d7b46c","#f0d58f",body,1,{opacity:.72});
      if(pole) {
        line("M-23-12q17 3 44-1m-41 1v13m38-13V0",ink,"none",body,2);
        rect(-25,0,10,8,blue,ink,body);
        rect(15,0,10,8,blue,ink,body);
      }
      if(pair)volunteer(-19,5,blue,person,true);
      const length=road.getTotalLength();
      const end=road.getPointAtLength(length);
      person.setAttribute("transform","translate("+end.x+" "+end.y+")");
      const keys=Array.from({length:13},(_,i)=>{
        const p=road.getPointAtLength(length*i/12);
        return {transform:"translate("+p.x+"px,"+(p.y-i%2*1.5)+"px)",opacity:i?1:0};
      });
      move(person,keys,{duration:2350,easing:"ease-in-out"});
    }
    function building(x,y,width,height,{modern=false,rustic=false,filled=false,caption=""}={}) {
      const g=group();
      rect(x+7,y+17,width-14,height-17,modern?"#e3d1a8":rustic?"#d1bc94":shale,shale,g);
      line("M"+x+" "+(y+19)+"l"+(width/2)+" -17 "+(width/2)+" 17Z",wheat,modern?clay:"#b08465",g);
      const doorX=x+width/2-8;
      rect(doorX,y+height-22,16,22,filled?paper:ink,shale,g);
      for(const dx of [18,width-31]) {
        rect(x+dx,y+26,13,13,modern?"#b3cbcc":filled?pale:ink,shale,g);
        if(rustic || modern)line("M"+(x+dx+6.5)+" "+(y+27)+"v11",wheat,"none",g,1);
      }
      if(caption)words(g,x+width/2,y+height+15,caption,{size:13});
      return g;
    }
    function marker(x,y,name,focus=false) {
      const mark=group(root,{"data-school":name});
      dot(x,y,focus?6.6:4.8,focus?clay:ink,mark);
      dot(x,y,focus?2.7:2,paper,mark);
      words(mark,x,y+23,name,{size:13});
      return mark;
    }
    function mountainRoute(last,vehicle) {
      hills();
      const first="M43 110Q77 100 109 101T175 89";
      const second="M175 89Q193 73 208 85T248 75Q266 65 293 65";
      track(first,blue);
      if(last==="泥洋")track(second,clay,170);
      marker(43,110,"山外班车");
      marker(175,89,"观下村",last==="观下");
      if(last==="泥洋")marker(293,65,"泥洋小学",true);
      if(vehicle==="walk")walk(second);
      if(vehicle==="tractor") {
        const a=group(root,{transform:"translate(252 62)"});
        const cart=group(a);
        rect(-15,-4,23,10,clay,shale,cart);
        rect(-2,-13,9,11,pale,shale,cart);
        dot(-9,7,5,ink,cart);
        dot(6,7,3,ink,cart);
        appear(cart,190,-55,13);
      }
      note(last==="观下"?"班车终点 · 路线示意":"观下至泥洋约二十里 · 路线示意");
    }
    function schools(choice) {
      hills();
      const outbound="M173 90q26-13 54-7t56-17";
      if(choice==="baiyang")track(outbound,clay,100);
      else line(outbound,shale,"none",root,1.4,{"stroke-dasharray":"3 5"});
      const down="M173 90q-35 17-63 14t-61 11";
      line(down,choice==="center"?blue:shale,"none",root,1.5,{"stroke-dasharray":"3 5"});
      marker(49,115,"镇中心小学",choice==="center");
      marker(173,90,"泥洋小学");
      marker(283,66,"白洋教学点",choice==="baiyang");
      const context=choice==="center"?"拟调中心校 · 示意":"家长联名邀约 · 距泥洋十多里";
      if(choice==="baiyang")walk(outbound);
      note(context);
    }
    function openBook(x,y,scale=1,parent=root) {
      const anchor=group(parent,{transform:"translate("+x+" "+y+") scale("+scale+")"});
      const g=group(anchor);
      line("M0 7l25-4 22 5 21-5 24 4v42l-24-4-21 4-22-4-25 4Z",wheat,paper,g);
      line("M47 8v40m-36-30 23 1m-23 9 23 2m24-11 24-1m-24 12 24-2",wheat,"none",g,1.15);
      return g;
    }
    function board(text) {
      rect(96,46,148,44,"#507262",ink);
      words(root,170,74,text,{color:paper});
    }
    function desk(x,y,student=true,parent=root) {
      const g=group(parent);
      if(student)volunteer(x,y-10,blue,g);
      line("M"+(x-22)+" "+(y+7)+"h44l-4 9h-35Z",wheat,"#d8bd89",g);
      line("M"+(x-17)+" "+(y+16)+"v8m35-8v8",wheat,"none",g);
      return g;
    }
    function paperSheet(x,y,w,h,title) {
      const g=group();
      rect(x,y,w,h,paper,wheat,g);
      words(g,x+w/2,y+21,title,{size:w>=170?16:13});
      for(let dy=30;dy<h-5;dy+=10)line("M"+(x+9)+" "+(y+dy)+"h"+(w-18),wheat,"none",g,1.15);
      return g;
    }
    function twoCards(left,right) {
      for(const [i,[label,detail]] of [left,right].entries()) {
        const x=91+i*158,g=group();
        rect(x-67,55,134,69,i?pale:paper,wheat,g);
        words(g,x,82,label);
        words(g,x,107,detail,{size:13});
        appear(g,i*260);
      }
    }

    switch(state) {
      case "handoff":
        appear(paperSheet(63,48,214,87,"汉字信息处理"));
        note("版面示意 · 接陈堃銶篇");
        break;
      case "textbooks":
      case "carry":
        hills();
        walk("M44 119Q88 105 126 110T194 87Q236 94 284 72",{pole:state==="carry"});
        appear(openBook(263,55,.48),260);
        note("老师沿山路把课本带到学校");
        break;
      case "appointment":
        twoCards(["奉新山区","泥洋小学缺老师"],["支月英","考到村小任教"]);
        break;
      case "bus":
      case "ascent":
      case "walk":
        mountainRoute(state==="bus"?"观下":"泥洋",state==="ascent"?"tractor":state);
        break;
      case "stone":
      case "stay":
        hills();
        appear(building(99,58,142,68,{filled:state==="stay"}));
        if(state==="stay") {
          appear(volunteer(72,111),320);
          appear(volunteer(257,110,blue),530);
        }
        note(state==="stone"?"泥洋小学旧教室 · 示意":"和当地老师一起留在村小");
        break;
      case "window": {
        rect(99,47,142,85,"#b59872",shale);
        rect(113,59,114,61,blue,shale);
        line("M170 59v61m-57-31h114",paper,"none",root,2.2);
        const sheet=rect(113,59,114,61,"#cedecc",paper);
        move(sheet,[{opacity:0,transform:"translateY(-14px)"},{opacity:.88,transform:"translateY(0)"}],
          {duration:1150,easing:"ease-out"});
        note("用薄膜和钉子补窗");
        break;
      }
      case "lesson":
      case "arts":
      case "groups":
      case "seat":
      case "student":
      case "substitute": {
        const lesson={
          lesson:"语文、数学",arts:"唱歌、画画",groups:"三个年级",
          seat:"泥洋小学",student:"二年级 · 刘毅恒",substitute:"李霞来代课",
        }[state];
        board(lesson);
        appear(volunteer(68,90,state==="substitute"?blue:clay));
        for(const [i,x] of [101,171,241].entries()) {
          appear(desk(x,107,state!=="seat"||i===0),130+i*160);
          if(state==="groups")words(root,x,151,["一年级","二年级","三年级"][i],{size:13});
        }
        if(state==="seat")note("先去家里问，孩子为何没来");
        if(state==="substitute")note("学生家长也走上讲台");
        break;
      }
      case "lamp": {
        rect(14,42,312,98,"#334e50","#53706a");
        const glow=dot(170,92,36,"#e5bf72");
        move(glow,[{opacity:.16},{opacity:.55}],{duration:1100});
        line("M147 104q4 24 23 24t23-24Z",wheat,paper);
        line("M170 104v-16",wheat,"none",root,2);
        const flame=line("M171 74q-11 14-5 20l7-1q5-8-2-19Z","#e2bc6e","#f3d37f");
        appear(flame,140);
        note("煤油和布条 · 备课灯",cream);
        break;
      }
      case "help":
        twoCards(["小强","家里一时交不起学费"],["老师上门","劝学并出钱帮忙"]);
        break;
      case "visit":
        hills(true);
        walk("M37 119q50-26 90-19t71-8q41-12 83-20",{lantern:true});
        note("放学后走山路去家访");
        break;
      case "enroll":
        board("一年级");
        appear(volunteer(170,109));
        appear(desk(170,111,false),230);
        note("小红 · 十岁入学");
        break;
      case "after":
        twoCards(["小红","泥洋首位本科生"],["小强","大学毕业后进企业"]);
        note("《江西日报》报道用名");
        break;
      case "option":
      case "baiyang":
        schools(state==="option"?"center":"baiyang");
        break;
      case "letter":
        appear(paperSheet(69,47,202,88,"白洋家长联名邀约"));
        note("据采访绘制 · 信纸示意");
        break;
      case "families":
        twoCards(["泥洋的学生","从前听她上课"],["白洋的家长","现在请她来教孩子"]);
        break;
      case "disc": {
        rect(86,50,169,66,ink,wheat);
        const screen=rect(96,58,149,50,pale,sage);
        appear(screen,150);
        const disc=group();
        dot(65,108,15,blue,disc);
        dot(65,108,4,paper,disc);
        appear(disc,200,55,0);
        words(root,170,88,"播放课件");
        note("嗓子累了，让孩子继续看课");
        break;
      }
      case "lunch":
        rect(84,94,172,19,"#d9bd87",wheat);
        for(const x of [109,170,231]) {
          appear(volunteer(x,78,blue));
          line("M"+(x-9)+" 95q4 10 9 10t9-10Z",wheat,paper);
        }
        note("学生家长不在家时，老师帮着照看");
        break;
      case "old-class":
        hills();
        appear(building(100,57,140,70,{rustic:true,caption:"旧平房 · 示意"}));
        break;
      case "build":
        hills();
        for(const [i,y] of [116,104,92].entries()) {
          const row=group();
          for(let j=0;j<4;j++)rect(93+j*36+(i%2?11:0),y,35,11,"#bf8f71",clay,row);
          appear(row,240*i,0,-12);
        }
        appear(volunteer(66,112,clay),200);
        note("在上课之外帮忙搬砖运料");
        break;
      case "new-class":
        hills();
        appear(building(93,46,155,72,{modern:true,caption:"教学楼与操场 · 示意"}));
        appear(volunteer(69,112,blue,root,true),410,-18,0);
        appear(volunteer(275,108,clay,root,true),490,18,0);
        break;
      case "follow":
        hills();
        walk("M44 119q56-33 104-20t60-15q33-13 69-11",{pair:true});
        note("支月英与胡祖涛 · 走访乡亲");
        break;
      case "memory":
        twoCards(["泥洋小学","一批批学生"],["白洋教学点","孩子接着上课"]);
        break;
      case "next":
        hills();
        appear(paperSheet(202,65,87,49,"乡邮来信"),330);
        track("M44 117q57-19 81-12t70-20");
        note("四川木里 · 接马班邮路");
        break;
    }

  }

  window.tourRuralTeacherStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
