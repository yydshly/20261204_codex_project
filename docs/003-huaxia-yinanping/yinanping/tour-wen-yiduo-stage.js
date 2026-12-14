(() => {
  const cards = {
    mogao:["paper","上一回 · 敦煌","把窟里的画留下来","到昆明，留下的是话","cliff"],
    city:["paper","1946年 · 云南昆明","翠湖北面是云南大学","地图转到东陆校区","lake"],
    "city-hall":["paper","昆明 · 云南大学","校园里的至公堂","七月十五日的报告会址","hall"],
    north:["paper","抗战胜利后 · 昆明","西南联大分批北返","留在昆明的学生仍在奔走","route"],
    peace:["paper","1946年夏 · 内战爆发","昆明有人要求和平","学生和文教界继续发声","audience"],
    professor:["paper","昆明 · 西南联大","闻一多","写诗、教书，也参与民盟","book"],
    bookroom:["paper","昆明 · 北门街","李公朴办过北门书屋","图书与社会教育","book"],
    "li-attack":["paper","7月11日晚 · 青云街一带","李公朴归途中遇袭","张曼筠当时同行","street"],
    "first-aid":["paper","云南大学校史记录","几名学生送他去医院","舒宁训、杨实、叶星","people"],
    july12:["paper","7月12日清晨 · 张国男回忆","李公朴去世","数日后举行报告会","quiet"],
    call:["paper","昆明学联与民盟云南方面","组织遇害经过报告会","会议地点定在至公堂","hall"],
    "hall-photo":["paper","云南大学至公堂 · 现代照片","这里举行了报告会","翠湖北面的会址","photo"],
    report:["paper","7月15日 · 至公堂","张曼筠向大家报告","讲李公朴遇害的经过","lectern"],
    audience:["paper","至公堂 · 七月十五日","来听报告会的人","学生、市民、老师","audience"],
    stand:["paper","报告会 · 即席发言","闻一多起身说话","后来被称为最后一次讲演","lectern"],
    "wen-portrait":["paper","闻一多 · 生前照片","站起来追问","讲演见当年报刊记录","photo"],
    question:["paper","讲演节录 · 新华社七月二十八日电",undefined,undefined,"lectern"],
    appeal:["paper","至公堂讲演 · 续","对在场的昆明青年说","希望大家继续争取和平","audience"],
    notes:["paper","记录 · 云大外语系何丽芳","边听边在纸上记","她后来改名余丹","notes"],
    pass:["paper","会场笔记 · 接过记录","何丽芳交给文庄","学联成员审看笔记","pass"],
    editor:["paper","把笔记整理成报稿","文庄为稿子拟题","编辑段家陵接手排印","paper"],
    type:["paper","《学生报》· 排印","一行一行排成文字","让讲演传出会场","type"],
    reporters:["paper","7月15日下午 · 民主周刊社","记者招待会","闻一多继续谈李公朴遇害","lectern"],
    lane:["paper","7月15日下午 · 西仓坡","和儿子一起回家","会址到归处只标方位","street"],
    loss:["paper","1946年7月15日 · 西仓坡","闻一多当天去世","陪同的儿子也受了伤","quiet"],
    survive:["paper","西仓坡 · 同行的家人","闻立鹤身受重伤","后来活了下来","people"],
    "student-paper":["paper","1946年7月21日 · 昆明","《学生报》刊出记录","记录稿从会场传到街头","paper"],
    headline:["paper","《学生报》标题节录 · 排印展示",undefined,undefined,"paper"],
    "other-pages":["paper","1946年7月28日与8月2日","还有两种报刊记录","新华日报、民主周刊","compare"],
    versions:["paper","同一场讲话 · 不同刊本","记录有取舍","题目、字句并不一样","compare"],
    collected:["paper","1948年 · 开明书店","《闻一多全集》","由朱自清主持编辑","book"],
    readers:["paper","报纸、全集、课本","后来的人还能读到","纸上的文字留了下来","people"],
    keep:["paper","从记下话，到让人读到","何丽芳、文庄、段家陵","还有他们接手的这张纸","pass"],
    next:["paper","下一篇 · 1947年1月","山西文水 · 云周西村","刘胡兰与村里的人","street"],
  };
  const images={
    "hall-photo":["wen-yiduo-hall","至公堂现代照片 · Daderot"],
    "wen-portrait":["wen-yiduo-portrait","闻一多生前照片 · 摄影者不详"],
  };

  function draw({panel,state,title,detail,text:quote,svg,words,move}) {
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#26433d",blue="#54818a",green="#39705e",red="#9a4c34",sand="#b68b5b",paper="#fff8e6",tan="#e4cfaa";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",width=1.5,attrs={})=>svg(g,"path",{d,stroke,fill,
      "stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const label=(x,y,value,style)=>words(g,x,y,value,"tour-wy-"+style);
    const run=(node,keys,duration=930,delay=0)=>move(node,keys,{duration,delay,easing:"ease-in-out"});
    function group(x,y,scale,paint) {
      const parent=g;
      const base=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+scale+")"});
      g=svg(base,"g");
      const item=g;paint();g=parent;
      return item;
    }
    function person(x,y,s,tone=green) {
      return group(x,y,s,()=>{
        path("M-2 -10L-5 0M3 -10L6 0",ink,"none",2.3);
        path("M-6 -10L-4 -22H4L6 -10Z",tone,tone,1.4);
        dot(0,-27,4,ink);
      });
    }
    function page(x=31,y=58,w=75,h=66,print=false) {
      rect(x,y,w,h,paper,sand,3);
      for(let i=0;i<4;i++){
        const row=y+19+i*11;
        if(print){
          path("M"+(x+8)+" "+row+"h"+(w/2-13)+"m10 0h"+(w/2-13),sand,"none",1.15);
        }else{
          path("M"+(x+9)+" "+row+"h"+(w-18-(i%2)*8),sand,"none",1.15);
        }
      }
    }
    if(images[state]){
      const [file,credit]=images[state];
      const wide=state==="hall-photo";
      const width=wide?302:121;
      const frame=group(0,0,1,()=>{
        rect(18,44,width+2,105,tan,sand,2);
        svg(g,"image",{href:"assets/tour/sources/"+file+".webp",x:19,y:45,width,height:103,preserveAspectRatio:"xMidYMid meet"});
      });
      run(frame,[{opacity:.15},{opacity:1}],720);
      if(!wide){label(154,80,title,"title");label(154,107,detail,"detail")}
      label(170,164,credit,"credit");
      return;
    }
    if(state==="question"||state==="headline"){
      const broken=state==="question"?[quote.slice(0,11),quote.slice(11)]:[quote];
      path("M29 46H311",sand);
      for(const [i,line] of broken.entries())label(170,76+i*29+(broken.length===1?11:0),line,"quote");
      return;
    }
    path("M135 46V132","#cbb58d");
    switch(cards[state][4]){
      case "cliff":
        path("M14 116V68L47 60 77 66 99 57 124 66V116Z",ink,tan,1.6);
        for(const [x,y] of [[37,87],[66,86],[97,84],[52,109],[92,109]])path("M"+(x-5)+" "+y+"v-8q5-6 10 0v8Z",ink,sand);
        break;
      case "lake":
        path("M36 64Q12 86 27 104Q51 128 88 119Q122 109 112 86Q96 59 68 61Z",blue,"#b1ced0",1.6);
        dot(78,61,4,red);path("M56 90l19 -23",green);break;
      case "route":
        path("M22 126L111 64M99 63L111 64l-2 12",green,"none",2.3,{"stroke-dasharray":"5 3"});
        dot(22,126,4,red);break;
      case "hall":
        rect(24,80,91,39,tan,ink);
        path("M15 81L69 57L125 81Z",ink,green);
        rect(59,92,22,27,ink);path("M40 87v31m58 -31v31",red);break;
      case "audience":
        for(const x of [33,69,105])person(x,99,.78);
        person(51,122,1.02,red);person(86,122,1.02);
        break;
      case "book":
        page(16,62,53,60);page(70,62,53,60);
        path("M69 62v60",red);break;
      case "street":
        path("M16 124L55 85L122 76",sand,"none",4);
        rect(20,68,27,30,tan,ink);path("M17 67l16 -11 18 11",ink,green,2);
        dot(74,83,4.4,red);break;
      case "people":
        person(41,119,1.36,red);person(75,116,1.22);person(105,118,1.09);
        break;
      case "quiet":
        rect(34,103,69,15,tan,sand,1);
        const marker=dot(70,92,5,red);
        run(marker,[{opacity:1},{opacity:.52}],1060);
        break;
      case "lectern":
        person(65,98,1.42,red);rect(46,94,39,30,tan,ink);
        path("M43 92h47",green,"none",2.4);break;
      case "notes":
        rect(20,57,101,67,paper,sand,2);
        for(let i=0;i<4;i++){
          const y=74+i*12;
          const stroke=path("M31 "+y+"h"+(78-i%2*16),i===0?red:ink,"none",1.4);
          run(stroke,[{strokeDasharray:"0 80"},{strokeDasharray:"80 0"}],470,i*200);
        }
        break;
      case "pass":{
        person(27,118,1.14,red);person(111,118,1.14);
        const slip=group(68,88,.62,()=>page(-30,-22,62,47));
        run(slip,[{transform:"translateX(-20px)"},{transform:"translateX(16px)"}],1100);
        break;
      }
      case "paper":
      case "type":
        page(24,54,91,75,true);path("M34 66h70",red,"none",2.3);
        break;
      case "compare":
        page(16,59,46,64,true);page(74,59,46,64,true);
        path("M24 68h30m27 0h30",red,"none",2.1);
        break;
    }
    label(146,79,title,"title");
    label(146,106,detail,"detail");
  }

  window.tourWenYiduoStage={cards,draw};
})();
