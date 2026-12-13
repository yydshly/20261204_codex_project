(() => {
  const cards={
    fiefs:["map","文帝时 · 郡县与封国同在汉朝境内",[["朝廷","郡县由朝廷派官"],["诸侯王","在封国内设官"]]],
    recommend:["slips","河南郡长官吴公举荐贾谊",["洛阳 · 年少以文知名","吴公入朝 · 向文帝推荐"]],
    scholar:["slips","长安 · 二十来岁任博士",["博士","备朝廷议事咨询"]],
    rise:["map","在长安 · 一年内升任",[["博士","参与朝廷议事"],["太中大夫","升任后继续进言"]]],
    reform:["slips","他想改哪些旧制度",["改礼制和官制","让列侯回封地"]],
    opposition:["map","《史记》所记 · 老臣反对升任",[["周勃、灌婴等","指他年轻、想揽权"],["汉文帝","改派长沙任职"]]],
    departure:["route","外任 · 从长安赴长沙",[["长安","汉朝廷"],["临湘","长沙国都"]]],
    tutor:["slips","临湘 · 长沙王太傅",["新职务 · 辅导长沙王","地方任职 · 离开长安朝议"]],
    xiang:["water","过湘水 · 写《吊屈原赋》",["《吊屈原赋》","由屈原想到自己的处境"]],
    crossing:["water","湘江所在 · 具体渡口不详",["湘江","按河段定位"]],
    owl:["slips","长沙任上 ·《鵩鸟赋》",["据《史记》，鵩鸟曾飞入住处","借鸟发问，写到祸福与去留"]],
    "two-works":["map","贾谊在南方留下的两篇赋",[["《吊屈原赋》","过湘水凭吊屈原"],["《鵩鸟赋》","写祸福和去留"]]],
    summons:["slips","《汉书》载 · 文帝下令召还",["由长沙王太傅奉召","回到长安"]],
    return:["route","奉召回京 · 从长沙到长安",[["临湘","起点 · 今长沙"],["长安","抵京后入见"]]],
    hall:["hall","未央宫 · 宣室在前殿",["参照《汉书》旧注","宫殿与坐席均为示意"]],
    ritual:["slips","宣室召见 · 文帝刚受祭福",["刚接受祭祀后的福礼","接着问鬼神之事"]],
    dialogue:["seats","宣室 · 贾谊回答文帝",["贾谊","汉文帝"]],
    seats:["seats","夜半 · 文帝向前挪席",["贾谊","汉文帝"]],
    admission:["slips","《史记》《汉书》所记 · 问答之后",["文帝承认自己讲不过贾谊","随后让他辅导梁怀王"]],
    poem:["slips","唐代李商隐《贾生》",["可怜夜半虚前席","不问苍生问鬼神"]],
    distinction:["map","一夜的问答与此后的议政",[["宣室问答","史书记这一夜问鬼神"],["后来进言","《汉书》另载奏疏"]]],
    liang:["map","梁国 · 文帝请贾谊辅导幼子",[["梁怀王","文帝幼子 · 爱读书"],["贾谊","梁怀王太傅"]]],
    divide:["divide","贾谊建议 · 把大封国分小",["一个大封国","若干较小封国"]],
    "end-liang":["slips","梁怀王坠马去世",["史书未记坠马地","贾谊自责未尽太傅之责"]],
    "end-jia":["slips","一年多以后 · 贾谊去世",["《史记》载年三十三","奏疏和辞赋留了下来"]],
    after:["map","后世读到的贾谊",[["《汉书》","保存了他的奏疏"],["传世辞赋","写下谪居的处境"]]],
    shrine:["hall","今天 · 长沙太平街贾太傅祠",["后人纪念贾谊的地方","旧宅具体格局未详"]],
    next:["route","下一篇 · 缇萦到了长安",[["长沙","本篇回望"],["长安","下一篇 · 缇萦上书"]]],
  };

  function draw({panel,state,svg,move}) {
    const [kind,,data]=cards[state];
    const ink="#364c45", slate="#446d70", jade="#dce7d9", paper="#f7ecd5", ochre="#b39b73", rust="#854d37";
    const root=svg(panel,"g",{class:"tour-jia-yi-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const at=(x,y,parent=root)=>group(parent,{transform:"translate("+x+" "+y+")"});
    function path(parent,d,stroke=ink,fill="none",width=1.6,attrs={}) {
      return svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    }
    function box(parent,x,y,width,height,fill=paper,stroke=ochre) {
      return svg(parent,"rect",{x,y,width,height,fill,stroke,rx:3});
    }
    function text(parent,x,y,value,size=14,fill=ink,weight=600) {
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":weight,"text-anchor":"middle"}).textContent=value;
    }
    function reveal(node,delay=0) {
      move(node,[{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:640,delay,easing:"ease-out"});
    }
    const foot=value=>text(root,170,151,value,12,slate);
    if(kind==="map" || kind==="route") {
      if(kind==="route"){
        const line=path(root,"M151 89h38m-7-6 7 6-7 6",rust,"none",1.8,{pathLength:1});
        move(line,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1100,easing:"ease-in-out"});
      }
      data.forEach(([title,detail],i)=>{
        const h=group();
        const x=81+i*178;
        box(h,x-70,50,140,75,i?jade:paper,i?slate:ochre);
        text(h,x,80,title,17,i?slate:rust,700);
        text(h,x,106,detail,13);
        reveal(h,i*180);
      });
      foot(kind==="route"?"两端地点 · 行程仅示方向":"据相应史料整理");
    } else if(kind==="slips") {
      const h=group(root,{"data-jia-yi-document":state});
      for(let x=47;x<=285;x+=14)box(h,x,45,12,87,state==="poem"?"#eee1bf":paper,ochre);
      path(h,"M42 52h255M42 124h255",rust,"none",2);
      box(h,56,59,228,57,"#f6ebd0",ochre);
      data.forEach((line,i)=>text(h,170,82+i*22,line,15,i?ink:rust));
      reveal(h);
      foot(state==="poem"?"后世诗作 · 李商隐":"简册只是示意 · 文字据史料整理");
    } else if(kind==="water") {
      path(root,"M15 44h142q-33 19-26 43t-27 44H15z",ochre,"#dadeca");
      path(root,"M325 43H237q-63 27-58 49t-19 39h165z",ochre,"#dadeca");
      path(root,"M157 44h80q-63 27-58 49t-19 39h-56q32-24 27-45t26-43z",slate,"#bed4d3");
      path(root,"M159 58q23-7 45-2m-60 22q18-7 38-2m-42 23q16-5 29 0",slate,"none",1.1);
      const title=group();
      box(title,89,72,162,45,paper,ochre);
      text(title,170,91,data[0],15,rust);
      text(title,170,108,data[1],12);
      reveal(title);
      foot("湘江河段示意 · 未定位渡口");
    } else if(kind==="hall") {
      path(root,"M36 86 86 51h168l50 35z",ink,"#c5a780",2);
      path(root,"M61 90h219m-3 0v42M64 90v42m40-42v42m131-42v42m-70-42v42m-19 0h47M40 133h261",ink,"none",2);
      const plate=group();
      box(plate,95,92,150,38,paper,ochre);
      text(plate,170,107,data[0],13,rust);
      text(plate,170,122,data[1],12);
      reveal(plate);
      foot(state==="shrine"?"取纪念地点 · 建筑未复原":"示意取景 · 据旧注定位");
    } else if(kind==="seats") {
      box(root,17,43,306,91,"#e8dfc7",ochre);
      path(root,"M26 89h287m-287 18h287",ochre,"none",1.1);
      function seated(x,coat,name,moving) {
        const h=group(at(x,99),moving?{"data-jia-yi-motion":"seat"}:{});
        path(h,"M-30 9H30l8 10h-76z",ochre,"#e4c696",1.4);
        svg(h,"circle",{cx:0,cy:-24,r:6,fill:coat});
        path(h,"M-10 3l3-21 12-3 9 15 11 10-14 4-7-9-11 10z",coat,coat,1.4);
        path(h,"M-5-29h11m-9-2v-4h7v4",coat,"none",1.3);
        text(h,0,32,name,12);
        return h;
      }
      seated(96,slate,data[0],false);
      const moved=seated(205,rust,data[1],state==="seats");
      if(state==="seats"){
        path(root,"M267 64h-51m7-5-7 5 7 5",rust,"none",1.5);
        move(moved,[{transform:"translateX(54px)"},{transform:"translateX(0)"}],
          {duration:1700,delay:100,easing:"ease-in-out"});
      } else {
        moved.setAttribute("transform","translate(43 0)");
      }
      foot(state==="seats"?"前席 · 文帝的坐席向贾谊靠近":"两人席位为讲解示意");
    } else {
      const left=group();
      box(left,24,54,111,64,"#e9d2af",ochre);
      text(left,79,88,data[0],15,rust,700);
      path(root,"M143 86h35m-6-5 6 5-6 5",rust,"none",2);
      const right=group(root,{"data-jia-yi-motion":"division"});
      for(const [x,y,w,h] of [[194,53,53,31],[252,53,64,31],[194,90,53,29],[252,90,64,29]]){
        box(right,x,y,w,h,jade,slate);
      }
      text(right,255,86,data[1],15,slate,700);
      reveal(left);
      move(right,[{transform:"translateX(-14px)",opacity:.12},{transform:"translateX(0)",opacity:1}],
        {duration:1100,delay:190,easing:"ease-out"});
      foot("讲解方案 · 方块数量只作示意");
    }
  }

  window.tourJiaYiStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
