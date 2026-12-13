(() => {
  const cards={
    start:["paper","1960年代初 · 从上海出发","",""],
    shortage:["paper","江南多地 · 福利机构缺粮","",""],
    reception:["paper","地方接收 · 两个数说的是谁","",""],
    nursery:["paper","1960年 · 乌兰花镇","",""],
    choice:["paper","60年代初 · 都贵玛接下保育工作","",""],
    children:["paper","一共二十八个孩子","",""],
    daily:["paper","保育院的一天","",""],
    tent:["paper","脑木更苏木 · 牧区保育点","",""],
    night:["paper","夜里照看 · 床位关系示意","",""],
    doctor:["paper","孩子生病 · 出门找医生","",""],
    homes:["paper","从保育点到不同家庭","",""],
    handover:["paper","来接孩子时 · 交代吃饭和身体情况","",""],
    "return-child":["paper","扎拉木吉的回忆 · 第一次接养","",""],
    visits:["paper","第二次接养 · 都贵玛继续探望","",""],
    "sun-shop":["paper","长大后的孙保卫 · 乌兰花镇","",""],
    visit:["paper","2006年 · 回脑木更探望","",""],
    potatoes:["paper","入冬前 · 扎拉木吉给额吉送土豆","",""],
    names:["paper","后来寻亲 · 还要找回儿时姓名","",""],
    training:["paper","保育工作之后 · 学接产","",""],
    kit:["paper","牧区接生 · 药箱示意","",""],
    "kit-pass":["paper","2016年 · 旧药箱交给接手的医生","",""],
    honor:["paper","2019年 · 人民楷模","",""],
    memory:["paper","亲历者的回忆与作品改编","",""],
    next:["paper","下一篇 · 1960年代初的河南林县","",""],
  };
  function draw({panel,state,svg,move}) {
    const ink="#314a40", green="#557257", clay="#884c35", rim="#d7c299", straw="#f9edce", leaf="#e1e9d1";
    const root=svg(panel,"g",{class:"tour-duguima-illustration","aria-hidden":"true"});
    const path=(d,stroke=ink,fill="none",width=2)=>svg(root,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round"});
    const rect=(x,y,width,height,fill=straw,stroke=rim)=>svg(root,"rect",{x,y,width,height,rx:4,fill,stroke});
    const dot=(cx,cy,r,fill)=>svg(root,"circle",{cx,cy,r,fill});
    const text=(x,y,value,style="text")=>{
      const node=svg(root,"text",{x,y,class:"tour-du-"+style});
      node.textContent=value;
      return node;
    };
    const reveal=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:400,delay,fill:"both"});
    const glide=(node,x,y,delay=0)=>move(node,[
      {transform:"translate("+x+"px,"+y+"px)",opacity:0},
      {transform:"translate(0,0)",opacity:1},
    ],{duration:670,delay,fill:"both",easing:"ease-out"});
    function connection(from,to,y=89){
      const length=to-from+16;
      const line=path("M"+from+" "+y+"H"+to+"m-6-4 6 4-6 4",clay);
      move(line,[{strokeDasharray:"0 "+length},{strokeDasharray:length+" 0"}],{duration:830,fill:"both"});
    }
    function steps(first,second){
      rect(20,53,132,73);
      reveal(rect(189,53,132,73,leaf,green),320);
      text(86,79,first[0],"center");
      text(86,103,first[1],"center");
      reveal(text(255,79,second[0],"center"),390);
      reveal(text(255,103,second[1],"center"),470);
      connection(155,184);
    }
    function tent(){
      path("M23 110V85l54-27 54 27v25Z",green,leaf);
      path("M23 85h108m-81 0v25m55-25v25m-41 0V91h26v19M34 93h14m58 0h14",green);
      path("M15 114h123m-107 11h19m48-1h25",green);
    }
    function satchel(x,y){
      rect(x,y,74,49,"#d6b283",clay);
      path("M"+(x+24)+" "+y+"v-10h26v10m-49 17h73m-39-3v10h8v-10z",clay);
    }
    function depiction(icon,heading,copy){
      if(icon==="tent")tent();
      else if(icon==="kit")satchel(34,72);
      else if(icon==="bowl"){
        path("M26 85H126Q115 125 76 125T26 85Z",green,leaf);
        path("M26 85q50-12 100 0m-77-19q-7-6 0-13m26 13q-7-6 0-13m26 13q-7-6 0-13",green);
      }else if(icon==="potatoes"){
        path("M31 97h91l-15 30H46Z",clay,"#d8ba88");
        for(const [i,x] of [49,70,91,108].entries()){
          const potato=svg(root,"ellipse",{cx:x,cy:i%2?86:92,rx:13,ry:10,fill:"#bc8a54",stroke:clay});
          glide(potato,0,-15,i*110);
        }
        path("M38 100q37 9 77 0m-71 12h65",clay);
      }else if(icon==="paper"){
        rect(42,55,62,77);
        path("M52 73h40m-40 15h40m-40 15h31m-31 15h21",clay);
      }else if(icon==="honor"){
        path("M54 57h43v23L75 94 54 80Z",clay,"#c99253");
        dot(75,108,17,"#ac733e");
        dot(75,108,11,"#e0b574");
      }
      text(147,82,heading,"head");
      text(147,109,copy);
    }
    if(state==="reception"||state==="children"){
      text(25,94,state==="reception"?"3000余":"28","number");
      text(177,77,state==="reception"?"内蒙古多地先后接收":"四子王旗这批孩子","head");
      text(177,102,state==="reception"?"其中四子王旗接收28人":"先在保育院接受照护");
      if(state==="children"){
        for(let i=0;i<28;i++)reveal(dot(27+i*10.5,127,2.55,green),i*22);
      }else text(25,133,"时间为20世纪60年代初");
      return;
    }
    if(state==="night"){
      rect(16,49,132,95,"#e2e7d4",green);
      svg(root,"ellipse",{cx:82,cy:97,rx:56,ry:36,fill:"none",stroke:green,"stroke-dasharray":"3 3"});
      for(let i=0;i<6;i++){
        const angle=i*Math.PI/3;
        rect(76+Math.cos(angle)*44,92+Math.sin(angle)*25,12,10,straw,rim);
      }
      const keeper=dot(82,97,5,clay);
      move(keeper,[{transform:"translate(0,0)"},{transform:"translate(28px,-14px)"}],{duration:740,delay:420,fill:"both"});
      reveal(dot(105,75,3.2,clay),310);
      text(162,75,"床围在四周","head");
      text(162,101,"都贵玛睡在中间");
      text(162,126,"哪边哭醒就往哪边走");
      return;
    }
    const pairs={
      start:[["上一站 · 北京","家人整理手稿"],["回到60年代初","上海一批孩子北上"]],
      shortage:[["上海、江苏等地","福利机构缺吃的"],["内蒙古","各地准备接收"]],
      choice:[["牧民都贵玛","念过书、做事认真"],["旗保育院","和助手照看孩子"]],
      doctor:[["夜里 · 保育点","孩子身体不舒服"],["牧区","出门求助医生"]],
      homes:[["28个孩子","都度过保育期"],["当地家庭","陆续接养"]],
      "return-child":[["探望","见孩子在做重活"],["都贵玛","先把孩子接回来"]],
      visits:[["有了另一家","扎拉木吉再次安家"],["往后几年","都贵玛仍去探望"]],
      visit:[["孙保卫等人","当年的孩子长大了"],["脑木更苏木","回去看望都贵玛"]],
      training:[["牧区","产妇离医院远"],["旗医院","参加接产培训"]],
      "kit-pass":[["都贵玛","保存多年的药箱"],["玛希毕力格","旗蒙中医院医生"]],
      memory:[["当事人口述","保育、接养和回访"],["后来作品","银幕和舞台演绎"]],
      next:[["四子王旗","草原保育"],["河南林县","向山那边引水"]],
    };
    if(pairs[state]){
      steps(...pairs[state]);
      return;
    }
    switch(state){
      case "nursery": depiction("paper","临时保育院","先找住处和人手"); break;
      case "daily": depiction("bowl","洗衣 · 喂饭 · 哄睡","保育员和助手一起照看"); break;
      case "tent": depiction("tent","一顶蒙古包","都贵玛带孩子到牧区"); break;
      case "handover": depiction("paper","孩子交给来接的家人","先说饮食和身体近况"); break;
      case "sun-shop": depiction("paper","孙保卫在镇上开店","一家兽药店"); break;
      case "potatoes": depiction("potatoes","额吉 · 蒙古语里的妈妈","扎拉木吉带来新土豆"); break;
      case "names": depiction("paper","找生身家人","原来的名字是一条线索"); break;
      case "kit": depiction("kit","背着药箱去牧户家","老师送的药箱"); break;
      case "honor": depiction("honor","都贵玛","获授国家荣誉称号"); break;
    }
  }
  window.tourDuguimaStage={cards,draw};
})();
