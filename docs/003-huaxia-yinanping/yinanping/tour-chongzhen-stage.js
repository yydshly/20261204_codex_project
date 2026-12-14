(() => {
  "use strict";

  const cards={
    proposal:["archive","1644年 · 京师廷议","南迁 / 让太子先赴南京","两案都只停在商议"],
    stayed:["archive","1644年 · 京师廷议","崇祯仍留在北京","南京方向没有实走路线"],
    summons:["paper","《明史》 · 征诸镇兵入援","调兵令已经发出","宁远、居庸关两处分别看"],
    missing:["archive","山海关与北京 · 援兵未至","吴三桂所部未能进入京师","抵达关口的具体日子有异载"],
    layout:["paper","明北京城 · 方位示意","内城在北，外城在南","西直门位于内城西侧"],
    shelter:["paper","谷应泰记载 · 西直门","城门一度接纳避难的人","战乱中有人没能活下来"],
    rations:["paper","谷应泰记载 · 城防缺人","京军久未领饷","临时召人守城，到者也少"],
    donation:["paper","谷应泰记载 · 市民助饷","有市民哭着捐出银子","捐银人姓名未见于此段记录"],
    outerFall:["paper","农历三月十八傍晚 · 《明史》","南面的外城先告破","北面内城次日清晨陷落"],
    innerFall:["paper","农历三月十九天将亮 · 《明史》","内城陷落","紫禁城北面是万岁山"],
    clothing:["archive","《明史·庄烈帝纪》所载衣襟遗语"],
    versions:["archive","同一遗语 · 两家记法","《明史》作「无伤」","谷应泰书作「勿伤」"],
    burial:["memory","《明史》 · 昌平安葬","当地人打开田贵妃墓","崇祯和周皇后在此合葬"],
    sites:["memory","北京市文物局 · 明十三陵保护范围","思陵 / 王承恩墓","同在陵区，分列为两处"],
    succession:["paper","1644年 · 北京城归属","明 → 大顺 → 清","南京随后见南明弘光朝"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-chongzhen-state":state});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const motion=(node,frames,duration=800)=>move(node,frames,{duration,easing:"ease-out"});
    function point(x,y,style){
      const icon=svg(layer,"circle",{cx:x,cy:y,r:4,class:"tour-ql-"+style});
      motion(icon,[{opacity:0},{opacity:1}]);
    }
    function chip(x,y,width,labelText,style){
      const box=svg(layer,"g");
      svg(box,"rect",{x,y,width,height:24,rx:3,class:"tour-ql-"+style});
      words(box,x+width/2,y+16,labelText,"tour-ql-label");
      return box;
    }
    function drawLine(d,style="arrow"){
      const route=ink(d,style);
      route.setAttribute("pathLength","1");
      motion(route,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],1050);
    }

    if(showingQuote){
      words(layer,42,79,text,"tour-liang-quote");
      label(170,108,"据《明史》所记版本");
      return;
    }

    if(["layout","shelter","outerFall","innerFall"].includes(state)){
      const innerFell=state==="innerFall";
      const outerFell=innerFell||state==="outerFall";
      const inner=ink("M66 45H187V98H66Z",innerFell?"warm":"paper");
      const outer=ink("M55 98H200V122H55Z",outerFell?"warm":"paper");
      if(outerFell)motion(innerFell?inner:outer,[{opacity:.3},{opacity:1}],900);
      label(163,69,"内城");
      label(140,115,"外城");
      ink("M107 66H132V92H107Z","sand");
      point(120,58,"land");
      point(66,73,"warm");
      if(state==="shelter")drawLine("M22 73H60m-7-5 7 5-7 5");
      label(259,56,innerFell?"景山 · 宫城以北":"北 ↑");
      label(259,82,innerFell?"十九日清晨内城陷落":state==="shelter"?"西直门一度开门":outerFell?"十八日傍晚外城失守":"宫城位于内城");
      label(259,110,outerFell?"按《明史》本纪":state==="shelter"?"画面为方位示意":"外城在内城南面");
      return;
    }
    if(state==="missing"){
      chip(21,57,86,"宁远","paper");
      const pass=chip(127,57,86,"山海关","land");
      chip(233,57,86,"北京","paper");
      drawLine("M107 69h19m-6-5 6 5-6 5");
      ink("M215 69h16m-10-5 5 10m0-10-5 10","seam");
      motion(pass,[{opacity:.3},{opacity:1}],950);
      label(170,105,"城破前，明援军没能进京");
      return;
    }
    if(state==="succession"){
      chip(21,55,77,"明","sand");
      motion(chip(132,55,77,"大顺","warm"),[{opacity:.2},{opacity:1}],700);
      motion(chip(242,55,77,"清","water"),[{opacity:.2},{opacity:1}],1250);
      drawLine("M98 67h33m-6-5 6 5-6 5m84 0h32m-6-5 6 5-6 5");
      label(170,109,"同一座城，一年两次易手");
      return;
    }

    const sheet=svg(layer,"g");
    ink("M21 48h49l13 13v49H21zm49 0v13h13","paper",sheet);
    ink("M31 65h34m-34 9h40m-40 9h32m-32 9h22","ink",sheet);
    if(state==="donation"){
      const coins=svg(layer,"g");
      [36,49,62].forEach((cx,i)=>svg(coins,"ellipse",{cx,cy:94+i*4,rx:10,ry:5,class:"tour-ql-sand"}));
      motion(coins,[{transform:"translateY(-13px)",opacity:0},{transform:"none",opacity:1}]);
    }else{
      motion(sheet,[{transform:"translateY(5px)",opacity:0},{transform:"none",opacity:1}]);
    }
    label(208,69,title,"heading");
    label(208,102,detail);
  }
  window.tourChongzhenStage={cards,draw};
})();
