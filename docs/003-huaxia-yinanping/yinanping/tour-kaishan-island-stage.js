(() => {
  const cards = {
    post:["paper","从木里的马班邮路到黄海"],
    location:["sea","燕尾港在岸上，开山岛在东边海里"],
    connection:["sea","一段海路，连接岛上和家里"],
    vacancy:["land","部队撤防后，由民兵值守"],
    first:["sea","1986年 · 王继才先上开山岛"],
    visit:["land","王仕花上岛探望，劝丈夫回家"],
    two:["sea","辞掉教职，王仕花也上岛值守"],
    cistern:["land","没有淡水 · 把雨水接进水窖"],
    lamp:["night","日常用电不足 · 夜里点煤油灯"],
    garden:["land","在石地间找地方种菜"],
    fishing:["sea","到岸边捕鱼"],
    gale:["night","遇到台风，船不能靠岛"],
    "water-left":["land","风浪断了补给 · 只剩半桶淡水"],
    "shore-food":["sea","到礁石间捡海螺"],
    school:["paper","王苏十三岁时离开学校"],
    family:["land","王苏留在岸上，照顾弟妹"],
    cargo:["night","渔船出海前 · 先把补给送到码头"],
    supply:["sea","渔船从岸上捎去米、菜和煤"],
    weigh:["land","王苏后来在港口给货车过秤"],
    word:["paper","渔船也替家里捎消息"],
    signal:["night","夜间亮起信号灯，提醒过往渔船"],
    basin:["sea","起雾时敲盆，提醒渔船避开礁石"],
    injury:["night","王继才在台风中跌伤"],
    return:["sea","次日 · 渔船载王继才回岸上就医"],
    dawn:["land","清晨 · 先升旗，再巡岛"],
    round:["land","巡看岛上和海面"],
    log:["paper","把天气和过往船只记进值班簿"],
    records:["paper","2014年 · 记者在岛上拍到值班簿"],
    wedding:["paper","王苏结婚 · 父亲等船回岸"],
    wait:["night","风浪拦住船，他没赶到女儿的婚礼"],
    ending:["paper","2018年7月27日 · 王继才去世"],
    apply:["paper","王仕花递交申请，继续守岛"],
    shift:["sea","哨所改由民兵分组轮值"],
    yan:["land","颜兵报名参加守岛"],
    continue:["paper","交班以后，巡岛和值班记录继续"],
    power:["land","2019年 · 风能和太阳能供电、储电"],
    desalinate:["sea","从海水里制取淡水"],
    lights:["night","新电网投用当晚 · 她把岛上的灯打开"],
    handover:["sea","从岸上送补给，到后来上岛接班"],
    next:["paper","下一篇 · 1987年，台湾开放赴大陆探亲"],
  };

  function draw({panel,state,svg,move}) {
    const dark="#31494f", ink="#435b57", coast="#a99c79", jade="#6c8772", sea="#8aaeb4";
    const paper="#fbf0d5", chalk="#e5ece2", muted="#b3c3bf", clay="#935741", gold="#edc17b";
    const root=svg(panel,"g",{class:"tour-kaishan-illustration","aria-hidden":"true"});
    const g=(parent=root,attributes={})=>svg(parent,"g",attributes);
    const at=(x,y,parent=root)=>g(parent,{transform:"translate("+x+" "+y+")"});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.6,attributes={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attributes});
    const box=(x,y,w,h,fill=paper,stroke=coast,parent=root)=>
      svg(parent,"rect",{x,y,width:w,height:h,fill,stroke,rx:2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const word=(x,y,value,parent=root,{size=14,fill=ink}={})=>{
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":650,"text-anchor":"middle"}).textContent=value;
    };
    const note=value=>word(170,152,value,root,{size:13});
    function arrive(node,delay=0,y=6) {
      move(node,[{opacity:0,transform:"translateY("+y+"px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:560,delay,easing:"ease-out"});
    }
    function house(x,y,parent=root) {
      const h=at(x,y,parent);
      box(-16,-16,32,19,paper,ink,h);
      path("M-20-16l19-13 21 13Z",ink,clay,h);
      box(-4,-8,8,11,coast,ink,h);
      return h;
    }
    function person(x,y,color,parent=root) {
      const h=g(at(x,y,parent));
      dot(0,-22,5.3,color,h);
      path("M0-16v16m-8-9 8-5 8 5M0-1l-7 12m7-12 7 12",color,"none",h,3);
      return h;
    }
    function letter(x,y,parent=root) {
      const h=g(at(x,y,parent));
      box(-22,-13,44,26,paper,clay,h);
      path("M-20-11L0 1l20-12",clay,"none",h);
      return h;
    }
    function supply(x,y,parent=root) {
      const h=g(at(x,y,parent));
      for(const [i,[label,color]] of [["米",paper],["菜","#d9e5c7"],["煤",muted]].entries()) {
        box(i*31-44,-13,27,29,color,ink,h);
        word(i*31-30,6,label,h,{size:13});
      }
      return h;
    }
    function rocks(x,y,parent=root) {
      const h=at(x,y,parent);
      path("M-38 3l14-13 12 2 17-16 17 6 9 11 16 10Z",ink,coast,h);
      path("M-23-9l4 5m20-15 8 8m4 4 13 3",chalk,"none",h,1.1);
      return h;
    }
    function water(night=false,storm=false) {
      box(14,45,312,90,night?dark:"#dce8e4",night?dark:sea);
      const waves=g();
      for(const [i,y] of [83,101,119].entries()) {
        const d=storm?"M24 "+y+"q24-18 48 0t48 0t48 0t48 0t48 0t48 0":
          "M22 "+y+"q36-6 72 0t72 0t72 0t72 0";
        path(d,night?muted:sea,"none",waves,storm?1.7:1.2,{opacity:.8-i*.16});
      }
      if(storm)move(waves,[{transform:"translateY(-3px)"},{transform:"translateY(3px)"},{transform:"translateY(0)"}],
        {duration:1400,easing:"ease-in-out"});
    }
    function boat(parent=root,reverse=false,load=false) {
      const h=g(parent,reverse?{transform:"scale(-1 1)"}:{});
      path("M-25 0l9 12h32L28-2 19 1Z",ink,clay,h,1.8);
      path("M-14 0v-12H2l7 12m-15-12v-10",ink,paper,h,1.65);
      if(load)box(9,-8,10,8,gold,ink,h);
      return h;
    }
    function crossing({reverse=false,loaded=false,blocked=false}={}) {
      water(blocked,blocked);
      path("M15 45h43v44l-14 27H15Z",ink,"#a5b296");
      path("M264 130l13-17 15-2 13-22 21 6v40Z",ink,"#aba688");
      const start=reverse?273:64,end=blocked?(reverse?244:147):reverse?64:274;
      const color=blocked?gold:reverse?clay:"#3d796d";
      const track=path("M"+start+" 101Q"+((start+end)/2)+" 76 "+end+" 101",color,"none",root,2.25,
        {"stroke-dasharray":"4 5"});
      const traveler=g(root,{"data-island-travel":state,"data-carries":loaded?"supplies":"people"});
      boat(traveler,reverse,loaded);
      const length=track.getTotalLength(), last=track.getPointAtLength(length);
      traveler.setAttribute("transform","translate("+last.x+" "+last.y+")");
      const frames=Array.from({length:13},(_,index)=>{
        const point=track.getPointAtLength(length*index/12);
        return {transform:"translate("+point.x+"px,"+(point.y-1.6*(index%2))+"px)"};
      });
      move(traveler,frames,{duration:2250,easing:"ease-in-out"});
      if(blocked) {
        path("M205 76l15 15m-15 0 15-15",gold,"none",root,2.2);
      }
      word(44,67,"岸",root,{fill:blocked?paper:dark});
      word(295,69,"岛",root,{fill:blocked?paper:dark});
    }
    function notebook(left,right) {
      const h=g();
      path("M56 58q55-9 114 3 57-12 114-3v65q-58-8-114 3-59-11-114-3Z",clay,paper,h,2);
      path("M170 61v65m-93-23h73m-73 10h51m62-10h73m-73 10h51",coast,"none",h,1.2);
      word(113,85,left,h);word(228,85,right,h);
      arrive(h);
    }
    function hillside(night=false) {
      water(night);
      path("M15 120l78-18 15-19 48 2 51-35 25 36 34 13 59 22v14H15Z",ink,night?"#4f6056":"#a7ab8d");
      path("M64 120l33-4 26-11 29-3 29-17 26-3 19-12",night?muted:paper,"none",root,2.2);
      house(234,92);
    }
    function cardsInOrder(entries) {
      for(const [i,[label,small]] of entries.entries()) {
        const x=92+i*156, h=g();
        box(x-66,56,132,70,i?chalk:paper,coast,h);
        word(x,82,label,h,{size:16});word(x,106,small,h,{size:13});
        arrive(h,i*180);
      }
    }

    switch(state) {
      case "post":
      case "next":
        cardsInOrder(state==="post"?[["四川木里","上一站 · 山间邮路"],["江苏连云港","这一站 · 岸岛之间"]]:
          [["开山岛","补给和守岛交接"],["台湾海峡","下一站 · 两岸探亲"]]);
        break;
      case "location":
      case "connection":
      case "first":
      case "two":
      case "supply":
      case "return":
      case "shift":
      case "handover":
      case "gale":
      case "wait":
        crossing({reverse:state==="return"||state==="wait",loaded:state==="supply",blocked:state==="gale"||state==="wait"});
        note({
          location:"燕尾港镇在西 · 开山岛在东",
          connection:"过海带人，也带补给和家里的消息",
          first:"王继才独自上岛 · 航向示意",
          two:"王仕花后来上岛，与丈夫共同值守",
          supply:"王苏送到码头，渔民带上岛",
          return:"具体上岸处和医院不详",
          shift:"分组接岗 · 人数为图示",
          handover:"岸边和岛上的往返继续",
          gale:"风浪太大 · 岸岛交通中断",
          wait:"王苏在岸上等 · 船没能开",
        }[state]);
        break;
      case "vacancy":
      case "visit":
        hillside();
        if(state==="visit") {
          arrive(person(250,118,jade));
          arrive(person(213,119,clay),220);
        }
        note(state==="vacancy"?"驻岛部队撤防 · 再由民兵来守":"空营房 · 两人在岛上商量去留");
        break;
      case "cistern":
      case "water-left": {
        const full=state==="cistern";
        const basin=full?"M96 78v52h148V78":"M132 69l8 61h61l8-61";
        path(basin,ink,paper,root,2.8);
        path(full?"M98 78h144":"M132 69h77",ink,"none",root,2);
        const waterLine=path(full?"M99 107q18-5 35 0t34 0 74 0v21H99Z":"M137 100q15-6 32 0t36 0l-4 27h-60Z",sea,"#9ebdc0");
        arrive(waterLine,full?420:60,4);
        if(full) {
          const drops=g();
          for(const x of [124,158,192,221])path("M"+x+" 50l-6 14",sea,"none",drops,2.5);
          move(drops,[{opacity:.1,transform:"translateY(-8px)"},{opacity:1,transform:"translateY(14px)"},{opacity:.3,transform:"translateY(24px)"}],
            {duration:1250,easing:"linear"});
        }
        note(full?"收存雨水 · 水窖剖面示意":"半桶水 · 据王仕花回忆");
        break;
      }
      case "lamp": {
        box(15,45,310,90,dark,dark);
        const flame=g();
        dot(170,81,35,"#67624c",flame);
        path("M169 65q24 19 1 36-17-8-1-36Z",gold,gold,flame);
        path("M146 63q-13 42 5 55h39q16-15 4-55Z",paper,"none",root,2);
        box(141,116,58,13,coast,paper);
        arrive(flame,210,0);
        note("煤油灯 · 日常照明");
        break;
      }
      case "garden": {
        hillside();
        const bed=path("M86 124l30-21 84 4-26 21Z",ink,"#8f7154");
        arrive(bed);
        for(const [index,[x,y]] of [[116,118],[137,114],[155,122],[174,116]].entries()) {
          const stalk=g();
          path("M"+x+" "+y+"v-12m0 6q-7-7-10-2m10 1q8-9 12-5",chalk,"none",stalk,2.25);
          arrive(stalk,index*150);
        }
        note("能种的空地少 · 菜畦示意");
        break;
      }
      case "fishing":
      case "shore-food":
        water();
        rocks(211,120);
        arrive(person(201,95,clay));
        if(state==="fishing")path("M202 79q-23-19-43 8L146 114",ink,"none",root,1.6);
        else {
          const shells=g();
          for(const x of [178,198,236])path("M"+x+" 123q-10-14 6-11 9 9-3 11Z",paper,gold,shells);
          arrive(shells,320);
        }
        note(state==="fishing"?"捕鱼补给 · 礁岸位置示意":"礁石间能找的食物 · 海螺");
        break;
      case "school":
      case "word":
        notebook(state==="school"?"原本要读初中":"岸上",
          state==="school"?"回家照顾弟妹":"托船传话");
        if(state==="word")arrive(letter(174,115),330);
        break;
      case "family":
        house(166,86);
        for(const [i,[x,name,color]] of [[87,"王苏",clay],[172,"王志国",jade],[252,"王帆",dark]].entries()) {
          arrive(person(x,110,color),i*160);
          word(x,147,name);
        }
        break;
      case "cargo":
        water(true);
        path("M14 104h219m-18 0v24m-12-24v24",coast,"none",root,7);
        arrive(person(136,97,paper),70);
        arrive(supply(193,87),440);
        note("米、菜、煤 · 半夜送到码头");
        break;
      case "weigh": {
        const truck=g();
        box(84,77,91,33,"#a0a889",ink,truck);
        path("M175 88h27l15 13v10h-42Z",ink,jade,truck);
        for(const x of [108,195])dot(x,111,8,dark,truck);
        path("M65 127h211",ink,"none",root,4);
        arrive(truck,50,0);
        note("司磅员 · 给货车过秤");
        break;
      }
      case "signal":
      case "basin": {
        water(state==="signal");
        rocks(83,117);
        const h=at(254,106);
        boat(h,true);
        if(state==="signal") {
          path("M64 103l7-37h18l7 37Z",paper,ink,root,2.3);
          const light=path("M89 65l114-16-4 42-110-16Z",gold,gold,root,1,{opacity:.62});
          arrive(light,150,0);
        } else {
          path("M59 84h55l-8 16H66Z",ink,clay);
          const sound=g();
          path("M128 76q15 12 0 24m13-31q24 18 0 38m15-47q34 24 0 56",ink,"none",sound,2);
          arrive(sound,240,0);
        }
        note(state==="signal"?"灯光 · 提醒前方有礁":"雾里看不清，敲盆提醒渔船");
        break;
      }
      case "injury":
        water(true,true);
        rocks(157,119);
        arrive(person(179,99,paper));
        note("台风中摔伤 · 次日由渔民送医");
        break;
      case "dawn":
      case "round": {
        hillside();
        path("M203 81v-26",ink,"none",root,2);
        if(state==="dawn") {
          const marker=g();
          path("M203 57h18l-3 9h-15Z",clay,clay,marker);
          move(marker,[{transform:"translateY(13px)"},{transform:"translateY(0)"}],{duration:940,easing:"ease-out"});
        } else {
          const route=path("M68 115l54-15 24-5 42-13 18-1",clay,"none",root,2,{"stroke-dasharray":"4 4"});
          const traveler=g(root,{"data-island-travel":"round"});
          person(0,-1,clay,traveler);
          traveler.setAttribute("transform","translate(206 81)");
          const length=route.getTotalLength();
          move(traveler,Array.from({length:13},(_,i)=>{
            const point=route.getPointAtLength(length*i/12);
            return {transform:"translate("+point.x+"px,"+(point.y-i%2)+"px)"};
          }),{duration:2200,easing:"ease-in-out"});
        }
        note("从营房出门 · 岛上工作流程示意");
        break;
      }
      case "log":
      case "records":
      case "continue":
        notebook("天气、风浪","往来船只");
        note(state==="records"?"按《光明日报》上岛采访整理 · 示意":"守岛值班簿 · 示意");
        break;
      case "wedding":
        cardsInOrder([["岛上","父亲等船"],["岸上","女儿等他到场"]]);break;
      case "ending":
        cardsInOrder([["1986年","王继才接岗"],["2018年","执勤时突发疾病"]]);break;
      case "apply":
        notebook("继续守岛","王仕花申请");note("申请书示意");break;
      case "yan":
        hillside();arrive(person(154,111,clay));note("报名参加轮值 · 颜兵");break;
      case "power": {
        hillside();
        const spinner=g(at(76,72));
        path("M76 73v47",ink,"none",root,2.4);
        path("M0 0v-23m0 23 20 12m-20-12-19 12",chalk,"none",spinner,3.2);
        move(spinner,[{transform:"rotate(0deg)"},{transform:"rotate(105deg)"}],{duration:1650,easing:"linear"});
        path("M182 110h59l12 17h-59Z",ink,"#6b929d",root,2);
        path("M194 124l-7-12m26 13-8-13m22 13-8-13m-32 7h60",chalk,"none",root,1);
        note("风机与太阳能板发电 · 电能可储存");
        break;
      }
      case "desalinate": {
        water();
        cardsInOrder([["海水","作为原水"],["淡水","经过设备制取"]]);
        const flow=path("M159 93h20m-5-4 5 4-5 4",clay,"none",root,2);
        arrive(flow,350,0);break;
      }
      case "lights":
        hillside(true);
        for(const [index,[x,y]] of [[72,118],[98,109],[127,98],[154,93],[182,80],[205,75],[223,64]].entries()) {
          const light=g();dot(x,y,4.2,gold,light);dot(x,y,1.9,paper,light);
          arrive(light,index*150,0);
        }
        note("2019年6月 · 灯照亮上山的台阶");
        break;
    }
  }

  window.tourKaishanIslandStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
