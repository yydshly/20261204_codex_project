(() => {
  "use strict";

  const cards = {
    pirates:["coast","嘉靖年间 · 浙江海面","史书称从海上来的劫掠武装为倭寇","其中有日本人，也有参与劫掠的中国人"],
    shoreHomes:["coast","浙东 · 从海岸到内地","船先靠岸，村镇先受冲击","劫掠也沿道路波及内陆"],
    outposts:["coast","明代卫所 · 戍守、望海、报信","海门卫守江口，桃渚和新河守两处所城","由海口往里，才到台州府城"],
    oldTroops:["coast","浙江海防 · 戚继光调任之后","卫所兵少经战阵，增募新兵","台州知府谭纶此前已招过乡兵"],
    villages:["muster","1559年 · 金华府义乌县","从乡里来的农户和矿工","戚继光从当地乡民中挑选新兵"],
    gather:["muster","义乌 · 募兵","义乌知县赵大河协助招募","本地人陈大成带乡众来应募"],
    numbers:["muster","义乌 · 选兵","入选数千人","各书记载的人数有出入"],
    roll:["muster","义乌募兵之后 · 编队","从各乡来的人编进同一支队伍","同听号令，也要熟悉同伴的职责"],
    teams:["drill","《纪效新书》· 选兵编队","同队的人各有职责","练习辨认身边人的位置与动作"],
    wetlands:["drill","浙江沿海 · 河港与湿地","水网之间，队伍一起走、一起停","画面示意沿海地形"],
    signals:["drill","《纪效新书》· 旗鼓号令","看旗、听鼓，随同伴一起行动","平时反复练习，临阵才听得懂"],
    together:["drill","《纪效新书》· 鸳鸯阵","从单人武艺转到一队人配合","图中小人表示职责，人数和站位从简"],
    shields:["drill","《纪效新书》· 同队分工","持盾者负责遮护","一队里还要有人负责其他器械"],
    branches:["drill","《纪效新书》· 同队分工","狼筅带有枝杈","就近看清它和盾、枪的形制区别"],
    cooperate:["drill","《纪效新书》· 同队分工","长枪和短兵器也各有用处","人员和器械都要练到能配合"],
    ready:["drill","义乌新兵 · 从乡民到骨干","新兵靠编队和操练磨合","这批人成为后来戚家军的骨干"],
    reserve:["coast","1561年 · 宁海与海门","主力往北，海门留兵","留在海门的兵准备策应各处"],
    raid:["coast","1561年 · 桃渚和新河告急","海上来船分走两路","新河城近已有居民遭到抢掠"],
    wait:["coast","1561年 · 新河所城","主力在北，新河在南","城内留守的人先设法应对"],
    wang:["wall","《戚少保年谱耆编》· 新河","王氏当时在新河","本段由戚继光儿子记下"],
    wall:["wall","戚氏年谱 · 城头","守卒和妇女一同上城","王氏让他们穿上军装列在城头"],
    watch:["wall","戚氏年谱 · 城外","来犯者望见城头，一时迟疑","年谱记他们疑心城内已有准备"],
    held:["wall","台州地方志 · 新河","新河所城守住","地方志还记后来攻城未克"],
    reinforce:["wall","1561年 · 新河来援","楼楠、胡守仁赶赴新河","唐尧臣另率所部由黄岩乘船"],
    helpers:["wall","戚氏年谱 · 地方接应","附近县乡兵赶来","城里的留守人员等到了外援"],
    provisions:["wall","戚氏年谱 · 援军粮食","主簿丁满运送军粮","新河解围也靠后方接应"],
    loss:["wall","戚氏年谱 · 温岭新塘一带","姜金等三名军士阵亡","发生在新河解围后的追击中"],
    repair:["town","1561年 · 台州府城","城墙还有几段没完工","图中的缺口只示意城防未修完"],
    families:["town","戚氏年谱 · 府城居民","城里人担心来不及逃","史书没有留下每户的去向"],
    meal:["town","戚氏年谱 · 府城城下","士卒没来得及吃饭","知府发粮，花街的消息又到了"],
    rescue:["town","台州地方志 · 城东花街","被掳的男女获救","参战者中有从义乌应募的陈大成"],
    nine:["outcome","1561年 ·《明史》戚继光传","九战皆捷","《明史》对这轮台州作战的记法"],
    returns:["outcome","台州地方志 · 白水洋战后","有台州百姓出城慰劳","新河和府城都守住了"],
    food:["outcome","1562年 · 福建兴化","当地居民带牛酒慰劳官兵","此事发生在福建，距台州之役一年"],
    oldTown:["memory","今日寻迹 · 临海桃渚","桃渚古城","城墙与城门还在当地"],
    inscription:["memory","台州地方志 · 温岭新河","地方志录有纪事碑名","以地方志的记载呈现"],
    museum:["memory","今日寻迹 · 椒江","戚继光纪念馆","海门人曾为戚继光立祠"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}) {
    const graphic=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,style="ink",parent=graphic)=>path(parent,d,"tour-tz-"+style);
    const label=(x,y,value,parent=graphic)=>words(parent,x,y,value,"tour-tz-label");
    const enter=(node,x=0,y=7,duration=700)=>move(node,[
      {opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    const group=(x,y,attributes={})=>svg(graphic,"g",{transform:`translate(${x} ${y})`,...attributes});
    const disk=(parent,x,y,r,kind)=>svg(parent,"circle",{cx:x,cy:y,r,class:"tour-tz-"+kind});
    function people(parent,kind="friend") {
      disk(parent,0,-12,4,kind);
      ink("M-8 9l3-16h10l3 16z",kind,parent);
    }
    function fort(parent) {
      ink("M-28 10V-9h8v-7h7v7h9v-7h8v7h9v-7h7v7h8v19z","stone",parent);
      ink("M-7 10V1a7 7 0 0114 0v9M-22-2h6m32 0h6","ink",parent);
    }
    function boat(parent) {
      ink("M-14 3h29l-5 7h-17zM0 3v-19l11 16H0","friend",parent);
    }
    function grain(parent) {
      ink("M-6-10h12l-3 5q11 10 4 15h-14q-7-5 4-15z","stone",parent);
      ink("M-4-6h8","ink",parent);
    }
    const kind=cards[state][0];
    if (kind==="coast") {
      ink("M14 81Q54 63 101 82T192 80q63-19 134 1v39H14z","water");
      const ports=state==="outposts" ? ["海门卫","桃渚所","新河所"] : ["府城和村镇","海岸","近海"];
      ports.forEach((port,index)=>{
        const x=66+index*103;
        const site=group(x,80);
        if(index!==2 || state==="outposts") fort(site); else boat(site);
        label(x,121,port);
      });
      if(state==="pirates" || state==="raid" || state==="shoreHomes"){
        const threat=svg(graphic,"g",{"data-coastal-threat":state});
        ink("M283 54Q240 45 199 62l11-1m-11 1 5-8M259 70Q219 67 179 81l10 1m-10-1 7-7","alarm",threat);
        enter(threat,15,-3,960);
      }
      if(state==="reserve" || state==="wait") label(165,53,"宁海在北 · 新河在南");
    } else if (kind==="muster") {
      const steps=state==="roll" ? ["各乡应募","编成一队","同听号令"] : ["农户","矿工","义乌应募"];
      steps.forEach((name,index)=>{
        const x=66+index*103;
        const item=group(x,82,{"data-recruit-part":index});
        const marker=svg(item,"g",{});
        people(marker,index===2?"lead":"friend");
        label(x,125,name);
        if(state==="gather" || state==="roll") enter(marker,index===2?-19:12,6,680+index*130);
      });
      ink("M102 82h26l-7-5m7 5-7 5M205 82h26l-7-5m7 5-7 5","ink");
    } else if (kind==="drill") {
      if (state==="wetlands") {
        ink("M16 77Q65 57 113 79T227 76q54-19 97 0v33H16z","water");
        const train=svg(graphic,"g",{"data-formation-role":"water"});
        [74,115,156,197].forEach(x=>people(svg(train,"g",{transform:`translate(${x} 92)`})));
        enter(train,-29,0,1250);
      } else if (state==="signals") {
        ink("M87 112V51l35 7-35 16","friend");
        ink("M198 67h38v29h-38zM198 95l-7 16m45-16 7 16m-6-47 17-12","stone");
        const beats=svg(graphic,"g",{"data-formation-role":"signal"});
        ink("M250 68q14 11 0 24m8-31q20 20 0 39","ink",beats);
        enter(beats,5,0);
        label(110,127,"旗"); label(217,127,"鼓");
      } else {
        const duties=[
          ["领队","M9 9V-23l12 4-12 6"],
          ["盾牌","M6-15q7-6 15 0v13q-4 7-7 9-5-3-8-9z"],
          ["狼筅","M7 8l13-37m-9 26 10-3m-9-3-6-7m8 1 9-5m-7 1-5-9"],
          ["长枪","M8 8l13-34m-5 4 7-7-1 9"],
          ["短兵器","M8 6l9-17 5-1-2 5-12 14"],
        ];
        duties.forEach(([name,tool],index)=>{
          const x=37+index*66;
          const item=group(x,84,{"data-formation-role":name});
          const active=state==="shields"?index===1:state==="branches"?index===2:state==="cooperate"?index>2:true;
          disk(item,0,0,26,active?"focus":"muted");
          const figure=svg(item,"g",{});
          people(figure,active?"friend":"dim");
          ink(tool,active?"gear":"dim",figure);
          if(active) enter(figure,-10,4,580+index*100);
          label(x,125,name);
        });
      }
    } else if (kind==="wall" || kind==="town") {
      const place=group(171,92,{"data-battle-place":kind==="wall"?"xinhe":"taizhou"});
      fort(place);
      if(state==="repair") ink("M185 83h13v8h-13z","gap");
      if(["wang","wall","watch","held"].includes(state)){
        const cast=state==="wang" ? [["王氏",151,"lead"]] : [["守卒",150,"friend"],["妇女",191,"lead"]];
        cast.forEach(([name,x,color],i)=>{
          const person=group(x,70,{"data-wall-cast":name});
          const actor=svg(person,"g",{});
          people(actor,color);
          enter(actor,0,16,700+i*140);
          label(x,54,name);
        });
      }
      if(state==="watch" || state==="held"){
        const outside=group(260,91);
        people(outside,"dim");
        ink("M233 84l-15 2m10-7-10 7 10 5","alarm");
        label(261,121,"城外");
      }
      if(state==="reinforce" || state==="helpers" || state==="provisions"){
        const aid=svg(graphic,"g",{"data-relief-part":state});
        ink("M39 83Q82 67 128 83l-9-7m9 7-10 4","aid",aid);
        const supplies=svg(aid,"g",{transform:"translate(64 88)"});
        if(state==="reinforce") boat(supplies);
        if(state==="helpers") people(supplies);
        if(state==="provisions") grain(supplies);
        enter(aid,-18,2,1000);
        label(66,121,{reinforce:"援军",helpers:"乡兵",provisions:"丁满运粮"}[state]);
      }
      if(state==="loss"){
        [244,265,286].forEach(x=>disk(graphic,x,89,4,"lead"));
        label(265,121,"姜金等人");
      }
      if(state==="families" || state==="rescue"){
        const residents=svg(graphic,"g",{"data-civilian-stage":state});
        const x=state==="rescue"?257:80;
        [x-11,x+11].forEach((px,i)=>people(svg(residents,"g",{transform:`translate(${px} 92)`}),i===0?"friend":"lead"));
        enter(residents,state==="rescue"?23:-11,0,950);
        label(x,124,state==="rescue"?"被掳居民获救":"府城居民");
      }
      if(state==="meal"){grain(group(73,91));label(73,121,"知府发粮");}
    } else if (kind==="outcome" || kind==="memory") {
      if(state==="nine"){
        ink("M104 53h131v65H104z","stone");
        words(graphic,170,95,"九战皆捷","tour-tz-count");
      } else if(state==="food"){
        const offering=svg(graphic,"g",{});
        grain(svg(offering,"g",{transform:"translate(198 90)"}));
        ink("M99 88q-3-21 22-16h30l13 8-9 9-8 1-2 16h-6l-3-14h-17l-3 14h-6l-3-15z","friend",offering);
        enter(offering,-20,0);
        label(168,125,"兴化百姓带来牛酒");
      } else if (state==="inscription") {
        ink("M136 109V64q34-28 68 0v45zM127 109h86v8h-86z","stone");
        ink("M151 75h38m-38 10h38m-38 10h38","ink");
      } else if(state==="museum") {
        ink("M100 75l70-29 70 29zM113 75v41m25-41v41m64-41v41m25-41v41m-126 0h138","stone");
        label(170,100,"海门 · 旧祠");
      } else if(state==="returns") {
        fort(group(87,88));
        const residents=svg(graphic,"g",{});
        [171,194,217].forEach(x=>people(svg(residents,"g",{transform:`translate(${x} 95)`})));
        enter(residents,-25,0);
        label(195,125,"百姓出城");
      } else {
        fort(group(171,88));
        label(170,125,"桃渚城门");
      }
    }
    words(panel,17,152,title,"tour-tz-title");
    words(panel,17,174,detail,"tour-tz-caption");
  }

  window.tourTaizhouStage={cards,draw};
})();
