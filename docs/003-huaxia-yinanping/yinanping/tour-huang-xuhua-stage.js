(() => {
  const cards={
    handover:["paper","从常州的探亲路，到离家的上海"],
    bag:["paper","1958年 · 只背个小背包去北京"],
    duty:["desk","北京调任 · 开始参加保密科研"],
    mail:["paper","从田墘写到北京的家信"],
    mailbox:["desk","信能往来，工作详情不能写"],
    stay:["paper","父亲去世后，他最终没有请假回去"],
    unknown:["paper","父亲知道的是北京和一个信箱号"],
    issue:["paper","祖慰 · 《文汇月刊》1987年第6期"],
    names:["paper","叫作“黄总设计师”，却写了李世英"],
    accounts:["paper","关于杂志怎么交到母亲手上"],
    read:["desk","据妹妹转述 · 母亲戴老花镜反复看"],
    recognition:["paper","她从儿媳李世英的名字认出儿子"],
    dates:["paper","探亲时间 · 回忆的年份有出入"],
    empty:["place","先回田墘，母亲已住在肇庆"],
    reunion:["place","赶到肇庆，母亲和儿子重逢"],
    walk:["place","七星岩 · 母亲牵着他的手说从前"],
    grave:["place","回乡后 · 他到父亲墓前祭拜"],
    "over-water":["sea","1988年 · 黄旭华和同事参加试验"],
    underwater:["sea","随艇下水 · 过程示意"],
    surface:["sea","试验完成，艇员共同返航"],
    "name-memory":["paper","多年以后，他还记得母亲的话"],
    daughter:["desk","女儿黄峻后来到汕尾讲父亲"],
    students:["desk","宋思蒙记得听过学长的报告"],
    scholarship:["paper","上海交大 · 奖学金与后辈"],
    "mag-found":["paper","一本薄薄的杂志，回答了多年的疑问"],
    next:["place","下一篇 · 贵州山里的望远镜选址"],
  };

  function draw({panel,state,svg,move}) {
    const ink="#454e46", leaf="#648371", field="#d8dfc7", blue="#557a88", water="#bbcfd0";
    const paper="#fbf0d8", sand="#bca784", red="#965743", dark="#3c555d", gold="#dec28e";
    const root=svg(panel,"g",{class:"tour-huang-family-illustration","aria-hidden":"true"});
    const g=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const at=(x,y,parent=root)=>g(parent,{transform:"translate("+x+" "+y+")"});
    const line=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const box=(x,y,w,h,fill=paper,stroke=sand,parent=root)=>svg(parent,"rect",{x,y,width:w,height:h,fill,stroke,rx:2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function word(parent,x,y,value,size=14,fill=ink) {
      svg(parent,"text",{x,y,"font-size":size,"text-anchor":"middle","font-weight":650,fill}).textContent=value;
    }
    const note=value=>word(root,170,151,value,13);
    function arrive(node,delay=0,x=0,y=7) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:590,delay,easing:"ease-out"});
    }
    function person(x,y,color,parent=root) {
      const h=g(at(x,y,parent));
      dot(0,-21,5.4,color,h);
      line("M0-14v16m-9-8 9-6 9 6M0 2l-6 10m6-10 7 10",color,"none",h,3);
      return h;
    }
    function letter(x,y,parent=root) {
      const h=g(at(x,y,parent));
      box(-38,-21,76,42,paper,red,h);
      line("M-37-19L0 4l37-23",red,"none",h);
      return h;
    }
    function cardsInOrder(entries) {
      entries.forEach(([title,caption],i)=>{
        const h=g(),x=92+i*156;
        box(x-66,52,132,76,i?field:paper,sand,h);
        word(h,x,81,title,16);word(h,x,107,caption,13);
        arrive(h,120+i*190);
      });
    }
    function magazine({label="",from="",mark=false,open=false}={}) {
      const covers=g();
      if(open) {
        line("M35 56q68-12 135 2 68-14 135-2v75q-67-10-135 2-68-12-135-2Z",red,paper,covers,2.2);
        line("M170 58v74m-114-25h94m-94 9h72m62-9h94m-94 9h64",sand,"none",covers);
        word(covers,103,86,label,15);
        word(covers,238,86,from,16,mark?red:ink);
        if(mark) {
          const under=line("M208 94h59",red,"none",covers,2.5,{pathLength:1});
          move(under,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:840,delay:620});
        }
      } else {
        box(72,46,197,89,paper,red,covers);
        box(72,46,197,21,"#cbaa82",red,covers);
        word(covers,171,62,"文汇月刊 · 1987年第6期",13);
        word(covers,171,94,"赫赫而无名的人生",19,red);
        word(covers,171,118,"祖慰 · 报告文学",13);
      }
      arrive(covers);
    }
    function land() {
      box(15,43,310,93,"#f0ead9",sand);
      line("M16 124l52-20 31 5 43-30 33 12 31-23 48 30 34-5 36 28v13H16Z",leaf,field);
      line("M16 125q85-11 116-4t69 0 123-6",leaf,"none",root,1.4);
    }
    function house(x,y) {
      const h=at(x,y);
      box(-22,-14,44,29,paper,ink,h);
      line("M-27-15L0-33l27 18Z",ink,red,h);
      box(-5,-2,10,17,sand,ink,h);
    }
    function transitionAlong(d,object,duration=1850) {
      const trace=line(d,blue,"none",root,1.6,{"stroke-dasharray":"4 5"});
      const traveler=g(root,{"data-huang-travel":state});
      object(traveler);
      const length=trace.getTotalLength(), end=trace.getPointAtLength(length);
      traveler.setAttribute("transform","translate("+end.x+" "+end.y+")");
      move(traveler,Array.from({length:13},(_,i)=>{
        const point=trace.getPointAtLength(i*length/12);
        return {transform:"translate("+point.x+"px,"+(point.y-i%2)+"px)"};
      }),{duration,easing:"ease-in-out"});
    }
    function waterSketch() {
      box(15,43,310,93,"#dce8e4",water);
      line("M16 70q19-5 38 0t38 0 38 0 38 0 38 0 38 0 38 0 43 0v65H16Z",blue,water);
      line("M31 108q23-5 46 0t46 0m17 8q23-5 46 0t46 0m11-22q15-4 30 0t30 0",blue,"none",root,1.1);
    }
    function hull(parent) {
      line("M-40-1q14-8 29-7l8 0v-8h14v8q18 0 30 8-13 10-31 10H-19q-12-1-21-11Z",dark,"#778b83",parent,1.8);
    }

    switch(state) {
      case "handover":
        cardsInOrder([["常州","上一篇 · 有人归家"],["上海","1958年 · 有人离家"]]);break;
      case "bag": {
        const h=g();
        line("M123 126l5-58q5-13 26-13h33q23 1 25 18l5 53Z",ink,leaf,h,2);
        line("M159 55v-8h22v8m-39 40h55v23h-55Z",ink,paper,h);
        line("M145 102h50",red,"none",h);
        arrive(h);note("调到北京 · 行李只有随身背包");break;
      }
      case "duty":
        cardsInOrder([["北京","接到新任务"],["保密科研","家信里不谈工作"]]);break;
      case "mail":
        transitionAlong("M72 93Q170 49 269 92",parent=>letter(0,0,parent));
        word(root,59,126,"田墘");word(root,281,126,"北京");note("日常通信仍在继续");break;
      case "mailbox":
      case "unknown":
        cardsInOrder([["家里知道","人在北京 · 有信箱"],["家里想问","单位在哪 · 做什么"]]);break;
      case "stay":
        cardsInOrder([["家里","父亲病重后去世"],["北京","想请假，最后没开口"]]);break;
      case "issue":
      case "mag-found":
        magazine();note("刊物信息按文献排版，非原刊影像");break;
      case "names":
      case "recognition":
        magazine({label:"黄总设计师",from:"李世英",open:true,mark:true});
        note(state==="names"?"设计师只写姓，妻子写了姓名":"李世英是家中的三儿媳");break;
      case "accounts":
        cardsInOrder([["一份自述","把杂志寄给母亲"],["另一份回忆","探亲时交给母亲"]]);break;
      case "read":
        magazine({label:"文章称谓",from:"李世英",open:true});
        line("M127 102q9-13 32-7h21q21-6 33 7-3 20-27 11l-7-9h-18l-9 9q-22 8-25-11Z",blue,"none",root,2.25);
        note("老花镜 · 据妹妹转述");break;
      case "dates":
        cardsInOrder([["探亲年份","1980年代后期"],["先后","出处保留各自记法"]]);break;
      case "empty":
        land();house(217,104);arrive(person(104,106,red));note("问过家里人才知道 · 母亲在肇庆");break;
      case "reunion":
        land();house(245,100);
        arrive(person(135,107,red),50,8);
        arrive(person(190,107,leaf),200,-8);
        line("M143 101q17 15 39 0",red,"none",root,2);
        note("据黄旭华采访回忆 · 母子在肇庆见面");break;
      case "walk":
        land();
        transitionAlong("M76 116Q127 110 167 112T253 91",parent=>{
          person(-12,-8,red,parent);person(10,-8,leaf,parent);
          line("M-5-15L3-15",red,"none",parent,2);
        });
        note("七星岩 · 牵着手，聊小时候");break;
      case "grave":
        land();
        box(215,71,29,51,sand,ink);
        line("M203 124h54m-116 0h51m-36-3 10-9 6-15",ink,"none",root,2.5);
        dot(173,90,5,red);
        note("墓地未作确址 · 据黄旭华自述");break;
      case "over-water":
      case "underwater":
      case "surface": {
        waterSketch();
        const trace={
          "over-water":"M76 67Q158 60 258 67",
          underwater:"M88 65Q166 65 243 112",
          surface:"M95 111Q173 70 256 64",
        }[state];
        transitionAlong(trace,hull,1900);
        note("随艇参加与返回 · 海面示意");break;
      }
      case "name-memory":
        magazine({label:"黄旭华",from:"李世英",open:true,mark:true});
        note("从另一个名字，认出儿子的工作");break;
      case "daughter":
      case "students": {
        const color=state==="daughter"?red:blue;
        box(81,51,177,47,field,leaf);
        word(root,169,80,state==="daughter"?"父亲晚年怎么带年轻人":"学校里听到的学长报告",14);
        arrive(person(94,113,color),130);
        for(const x of [161,194,227])arrive(person(x,119,ink),250+(x-161)*2);
        note(state==="daughter"?"黄峻 · 在汕尾讲述":"宋思蒙 · 回忆择业时想起那场报告");break;
      }
      case "scholarship":
        box(77,60,186,68,paper,red);
        word(root,170,88,"黄旭华奖学金",19,red);
        word(root,170,110,"上海交通大学",13);break;
      case "next":
        land();
        line("M56 112l31-17 36-8 47 41 47-43 44 9 24 11",ink,"none",root,2.3);
        dot(170,125,4,red);
        note("贵州平塘 · 接南仁东和大窝凼");break;
    }
  }

  window.tourHuangXuhuaStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
