(() => {
  const cards = {
    books:["paper","上一站 · 奉新的山路与课本"],
    valley:["land","四川凉山木里 · 村寨散在山谷和山坡"],
    schedule:["land","马班邮路 · 牵马驮件，按班投递"],
    reins:["paper","1985年 · 接过父亲的缰绳和邮班"],
    rounds:["land","一个邮班 · 县城到三处乡镇再返回"],
    saddle:["land","马背上 · 邮包、干粮和衣物"],
    walk:["land","马驮行李，人牵马走"],
    predawn:["night","寒假 · 王银海跟父亲天没亮就出发"],
    ride:["land","王银海走累了 · 骑一会儿马"],
    dismount:["land","马也走累了 · 父子继续步行"],
    snow:["snow","雪深到膝 · 王银海记得翻山这一段"],
    arrival:["land","到白碉乡 · 把信交给等候的乡亲"],
    door:["land","进村以后 · 把信送到人家门口"],
    outbox:["paper","山里写好的回信 · 带去县城寄"],
    goods:["paper","顺路捎来 · 盐、茶叶和药"],
    rain:["rain","1998年8月 · 暴雨和泥石流阻路"],
    "two-letters":["paper","白碉乡 · 邮包里有两封大学通知书"],
    wrap:["paper","先用塑料袋包好 · 再揣在怀里"],
    deliver:["rain","到门前 · 纸张还是干的"],
    graduates:["paper","海旭燕、益争拉初 · 大学毕业后参加工作"],
    "hand-off":["land","2006年起 · 王银海在父亲外出时替班"],
    years:["paper","王顺友 · 坚持走马班邮路三十二年"],
    road:["land","2017年 · 三桷垭乡通了公路"],
    engine:["land","从牵马 · 到骑摩托、开邮车"],
    call:["paper","有电话了 · 可先联系收件人"],
    truck:["land","2024年 · 邮车带着录取通知书进山"],
    "last-mile":["land","车开过山路 · 人继续走到门前"],
    "li-letter":["paper","李阿庆 · 西华大学录取通知书"],
    "zhang-letter":["paper","洞龙沟村 · 何勇把通知书交给张小清"],
    notebook:["paper","王顺友故居 · 一本手写的山歌歌词"],
    next:["land","下一篇 · 连云港外海的开山岛"],
  };
  const trail="M45 116Q67 108 95 112T149 94Q170 83 196 88T241 76Q262 65 288 77";
  const uphill="M38 120Q70 109 97 110T148 93Q180 80 204 85T256 67L287 62";
  const paved="M39 111Q69 84 103 93t62 1q32-22 55-13t75-10";

  function draw({panel,state,svg,move}) {
    const ink="#40564d", moss="#6d866a", tint="#dce7d0", paper="#fbf1da", sand="#ccb890";
    const clay="#9f6348", denim="#537a88", gray="#758582", night="#36525a", gold="#e4c581";
    const root=svg(panel,"g",{class:"tour-wang-post-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const rect=(x,y,w,h,fill=paper,stroke=clay,parent=root)=>
      svg(parent,"rect",{x,y,width:w,height:h,fill,stroke,rx:2.2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.65,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function words(parent,x,y,text,{size=15,color=ink}={}) {
      svg(parent,"text",{x,y,fill:color,"font-size":size,"font-weight":650,"text-anchor":"middle"}).textContent=text;
    }
    const note=(text,color=ink)=>words(root,170,151,text,{size:13,color});
    const anchor=(x,y,parent=root)=>group(parent,{transform:"translate("+x+" "+y+")"});
    function arrive(node,delay=0,x=0,y=8) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:620,delay,easing:"ease-out"});
    }
    function landscape(style="day") {
      const colors={
        day:[paper,"#b9c9aa","#d5e0c9",moss],
        snow:["#ecf0e8","#a8c0c2","#e7eeeb",gray],
        night:[night,"#526b66","#415b57","#6d8980"],
        rain:["#dae4de","#8caaa4","#b4c6b9",denim],
      }[style];
      rect(15,44,310,91,colors[0],colors[3]);
      path("M16 110l32-19 34 9 47-32 27 10 26-28 41 27 24-10 77 35v28H16Z",colors[3],colors[1]);
      path("M16 124l61-13 31 8 47-16 46 11 45-16 78 12v24H16Z",colors[3],colors[2]);
      if(style==="snow")path("M128 70l28 8 26-28 41 27-14-3-13 5-16-9-14 13Z",gray,"#f8f6e8",root,1);
      if(style==="night")dot(283,62,8,gold);
      if(style==="rain") {
        const streaks=group();
        for(let i=0;i<7;i++)path("M"+(40+39*i)+" 61l-8 13m9 7-8 13",denim,"none",streaks,1.1);
        move(streaks,[{opacity:.2,transform:"translateY(-7px)"},{opacity:.7,transform:"translateY(5px)"},{opacity:.38,transform:"translateY(17px)"}],
          {duration:1680,easing:"linear"});
      }
    }
    function person(x,y,color=ink,parent=root) {
      const g=group(anchor(x,y,parent));
      dot(0,-13,4.7,color,g);
      path("M-6 2l2-10 5-2 5 4 3 8Z",color,color,g);
      path("M-2 2l-4 7m8-7 5 6",color,"none",g,1.9);
      return g;
    }
    function horse(x,y,parent=root,{rider=false,pack=true}={}) {
      const owner=anchor(x,y,parent), g=group(owner);
      path("M-25-1q-8 2-12 11m32-9 1 13m-17-13-3 13m17-5 5 9m-17-10 3 9",
        clay,"none",g,2);
      path("M-25 2q1-11 13-12l14 3 8-9 1-7 5 5 7 1 5 9-7 3-6-5-4 13-16 4-11 1Z",
        clay,"#b38462",g,1.5);
      if(pack) {
        rect(-18,-12,15,13,"#638377",ink,g);
        path("M-17-8h12m-6-4v13",paper,"none",g,1.1);
      }
      if(rider)person(-3,-12,denim,g);
      return g;
    }
    function motor(x,y,parent=root) {
      const g=group(anchor(x,y,parent));
      for(const cx of [-12,12]) {
        dot(cx,6,6,gray,g);
        dot(cx,6,2,paper,g);
      }
      path("M-12 6l8-10 8 2 8 8-16 0-6-7m17 0 4-9 6 1",ink,"none",g,1.9);
      rect(-15,-10,12,7,moss,ink,g);
      return g;
    }
    function van(x,y,parent=root) {
      const g=group(anchor(x,y,parent));
      rect(-27,-16,36,21,moss,ink,g);
      path("M9-8h12l7 8v6H9Z",ink,"#a2b49b",g);
      path("M14-6h6l5 5H14Z",ink,tint,g,1);
      for(const cx of [-16,18]) {
        dot(cx,7,5,ink,g);
        dot(cx,7,2,paper,g);
      }
      return g;
    }
    function routeSketch(d,{style=clay,vehicle="",parcel=false,pavedRoad=false,delay=40}={}) {
      const road=path(d,style,"none",root,pavedRoad?5:1.4,pavedRoad?{opacity:.78}:{"stroke-dasharray":"4 5",opacity:.57});
      const trace=path(d,pavedRoad?paper:style,"none",root,pavedRoad?1.25:2.4,{pathLength:1});
      move(trace,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1450,delay});
      if(!vehicle)return;
      const turn=group(root,{"data-post-travel":state,"data-vehicle":vehicle});
      if(vehicle==="walk") {
        horse(-15,-10,turn);
        person(16,-6,ink,turn);
        path("M5-19l7 5",ink,"none",turn,1);
      }else if(vehicle==="ride") {
        horse(-1,-10,turn,{rider:true});
        person(28,-6,ink,turn);
      }else if(vehicle==="pair") {
        horse(-18,-12,turn);
        person(12,-8,ink,turn);
        person(29,-6,denim,turn);
      }else if(vehicle==="van")van(0,-8,turn);
      else if(vehicle==="motor")motor(0,-9,turn);
      else person(0,-9,ink,turn);
      if(parcel)envelope(-11,-34,23,14,turn);
      const length=road.getTotalLength(), last=road.getPointAtLength(length);
      turn.setAttribute("transform","translate("+last.x+" "+last.y+")");
      const keys=Array.from({length:15},(_,i)=>{
        const at=road.getPointAtLength(length*i/14);
        const bounce=vehicle==="van"?0:1.5*(i%2);
        return {opacity:i?1:.25,transform:"translate("+at.x+"px,"+(at.y-bounce)+"px)"};
      });
      move(turn,keys,{duration:2320,delay,easing:"ease-in-out"});
    }
    function home(x,y,parent=root) {
      const g=group(anchor(x,y,parent));
      rect(-15,-13,30,18,sand,gray,g);
      path("M-20-12L0-25l20 13Z",gray,clay,g);
      rect(-5,-8,10,13,ink,gray,g);
      return g;
    }
    function envelope(x,y,w,h,parent=root) {
      const g=group(anchor(x,y,parent));
      rect(0,0,w,h,paper,clay,g);
      path("M1 1l"+(w/2-1)+" "+(h*.53)+" "+(w/2-1)+" "+(-h*.53),clay,"none",g,1.2);
      return g;
    }
    function cardsAt(left,right) {
      for(const [i,[title,text]] of [left,right].entries()) {
        const x=92+i*156, g=group();
        rect(x-67,53,134,79,i?tint:paper,sand,g);
        words(g,x,81,title);
        words(g,x,110,text,{size:13});
        arrive(g,i*235);
      }
    }

    switch(state) {
      case "books": {
        const g=group();
        for(let i=0;i<3;i++)rect(107+i*10,94-i*14,105,15,i%2?tint:sand,moss,g);
        path("M99 83l131-10m-120 11v27m107-36v23",ink,"none",g,2.4);
        arrive(g,130);
        note("去学校的课本 · 从上一篇接入");
        break;
      }
      case "valley":
      case "schedule":
        landscape();
        for(const [i,[x,y]] of [[72,109],[161,100],[270,83]].entries())arrive(home(x,y),140*i);
        if(state==="schedule")routeSketch(trail,{vehicle:"walk"});
        note(state==="valley"?"村寨分散，公路和电话尚少":"马驮邮件，送到乡村再回县城");
        break;
      case "reins": {
        const g=group();
        path("M86 99q48-48 83-20t86 18m-166 0q-10 10 4 18 19 6 29-4m130-15q10 12-8 21",clay,"none",g,4);
        person(77,96,ink,g);person(268,96,moss,g);
        arrive(g);
        note("父亲的邮班 · 交给不满二十岁的王顺友");
        break;
      }
      case "rounds": {
        const route=[[44,"木里县城"],[125,"白碉乡"],[209,"三桷垭乡"],[294,"倮波乡"]];
        path("M43 88H302",clay,"none",root,1.6,{"stroke-dasharray":"4 5"});
        for(const [i,[x,title]] of route.entries()) {
          const g=group(root,{"data-post-stop":title});
          dot(x,88,6,i?moss:clay,g);
          words(g,x,115,title,{size:13.5});
          arrive(g,180*i);
        }
        note("一个来回常要近两周 · 班次示意");
        break;
      }
      case "saddle": {
        const g=horse(165,99,root);
        arrive(g);
        for(const [word,x] of [["干粮",68],["邮包",164],["衣物",262]]){
          words(root,x,142,word,{size:14});
          path("M"+x+" 126l"+(164-x)+" -34",gray,"none",root,1,{"stroke-dasharray":"3 4"});
        }
        break;
      }
      case "walk":
      case "predawn":
      case "ride":
      case "dismount":
      case "snow": {
        const theme=state==="snow"?"snow":state==="predawn"?"night":"day";
        landscape(theme);
        routeSketch(uphill,{vehicle:state==="ride"?"ride":state==="walk"||state==="predawn"?"walk":"pair",
          style:state==="predawn"?gold:clay});
        note({
          walk:"牵马过山道 · 动作示意",predawn:"天未亮 · 从县城一带出发",ride:"少年王银海短时骑马歇脚",
          dismount:"马也需要歇，父子下马一起走",snow:"雪山所在和当时线路未作确址",
        }[state]);
        break;
      }
      case "arrival":
      case "door":
      case "deliver":
      case "last-mile": {
        landscape(state==="deliver"?"rain":"day");
        arrive(home(271,90),160);
        if(state==="arrival")arrive(person(233,111,denim),230);
        routeSketch("M40 121q65-27 109-16t86-19",{vehicle:state==="arrival"?"pair":"person",parcel:state!=="arrival"});
        note({arrival:"乡亲在白碉等信",door:"王顺友多走一段，把信递到门口",
          deliver:"纸没湿 · 据海旭燕、益争拉初家人回忆", "last-mile":"下车后仍有一段路要走"}[state]);
        break;
      }
      case "outbox": {
        const g=envelope(44,67,104,55);
        const h=envelope(192,64,101,57);
        appearPair(g,h);
        words(root,96,143,"交给乡邮员",{size:13});
        words(root,243,143,"带回县城寄",{size:13});
        break;
      }
      case "goods": {
        for(const [i,word] of ["盐","茶叶","药"].entries()) {
          const g=group(), x=72+i*98;
          path("M"+(x-25)+" 119l-3-41 11-14h32l11 13-3 42Z",moss,i%2?tint:paper,g);
          words(g,x,101,word);
          arrive(g,180*i);
        }
        note("随邮包一路捎进山");
        break;
      }
      case "rain":
        landscape("rain");
        path("M30 114q54-12 87-16m85-11q49-4 103-19",clay,"none",root,2.2,{"stroke-dasharray":"6 5"});
        for(const [i,x] of [134,151,171,187].entries()) {
          const g=group();
          path("M"+x+" 105l-8 9 18 1Z",gray,sand,g);
          arrive(g,i*140,-7,-17);
        }
        note("白碉方向的山路受阻 · 位置示意");
        break;
      case "two-letters":
        showLetters("海旭燕","益争拉初");
        note("两封大学录取通知书");
        break;
      case "wrap": {
        arrive(envelope(110,58,120,70),90);
        const outer=rect(97,48,146,90,"#c9e1dd",denim);
        outer.setAttribute("opacity",".43");
        move(outer,[{opacity:0,transform:"translateY(-7px)"},{opacity:.56,transform:"translateY(0)"}],{duration:1100,delay:340});
        note("塑料袋包紧，放在怀里护住");
        break;
      }
      case "graduates":
        cardsAt(["海旭燕","大学毕业后工作"],["益争拉初","大学毕业后工作"]);
        break;
      case "hand-off":
        landscape();
        routeSketch(trail,{vehicle:"walk"});
        note("父亲外出时 · 王银海替班");
        break;
      case "years":
        cardsAt(["1985年","接父亲的邮班"],["32年","马班投递"]);
        break;
      case "road":
      case "engine":
      case "truck":
        landscape();
        routeSketch(paved,{style:denim,pavedRoad:true,vehicle:state==="engine"?"motor":state==="truck"?"van":""});
        if(state==="road")arrive(home(290,58),390);
        note(state==="road"?"三桷垭乡 · 2017年通公路":state==="engine"?"逐步改骑摩托、开邮车":"2024年 · 给沿线考生送通知书");
        break;
      case "call": {
        const g=group();
        rect(141,48,56,86,ink,gray,g);
        rect(148,58,42,53,tint,moss,g);
        dot(169,121,4,paper,g);
        words(g,169,85,"联系",{size:12});
        path("M211 79q10 10 0 22m13-29q19 19 0 37",moss,"none",g,1.5);
        arrive(g);
        note("有电话的地方，可先联系收件人");
        break;
      }
      case "li-letter":
      case "zhang-letter": {
        const g=envelope(82,56,176,65);
        const title=state==="li-letter"?"李阿庆":"张小清";
        const label=state==="li-letter"?"西华大学":"白碉乡洞龙沟村";
        rect(100,77,140,32,paper,sand);
        words(root,170,99,title);
        arrive(g);
        note(label+" · 录取通知书示意");
        break;
      }
      case "notebook": {
        const g=group();
        path("M65 60l53-4 51 8 50-8 55 4v66l-55-6-50 9-51-9-53 6Z",clay,paper,g);
        path("M169 64v65m-88-53 72 3m-72 8 72 4m-72 9 72 3m31-24 70-3m-70 15 70-4m-70 18 70-5",sand,"none",g,1.6);
        arrive(g);
        note("王顺友手写歌词本 · 示意");
        break;
      }
      case "next":
        path("M18 119q65 10 131-1t172-3m-303 12q65 10 131-1t172-3",denim);
        path("M119 111q43-18 72-48l18 34 29 14Z",gray,moss);
        appearPair(home(198,87),envelope(58,91,41,24));
        note("江苏外海 · 接开山岛篇");
        break;
    }

    function appearPair(a,b) {
      arrive(a,140);
      arrive(b,400);
    }
    function showLetters(left,right) {
      const a=envelope(26,57,128,69),b=envelope(185,57,128,69);
      for(const [x,title] of [[90,left],[249,right]]) {
        rect(x-47,85,94,28,paper,sand);
        words(root,x,105,title);
      }
      appearPair(a,b);
    }
  }

  window.tourWangShunyouStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
