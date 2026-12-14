(() => {
  "use strict";
  const cards={
    base:["paper","南京败退以后 · 金门、厦门","修船、筹粮、安顿家眷","郑成功另找可以长期驻军的基地"],
    chart:["archive","何斌 · 曾任公司通译","向郑成功提供台湾地图","史料留下对港道和供给的考虑"],
    residents:["paper","渡海前 · 台南一带","公司城堡与西拉雅村社","赤崁还有商户和农户"],
    harbor:["paper","4月 · 金门料罗到澎湖","船队先在澎湖停泊","再找机会向台湾出航"],
    wind:["paper","澎湖外海 · 东吉屿一带","遇风，折回澎湖","后来再次出航"],
    bay:["paper","台江位置示意 · 外海、沙洲、内海","鹿耳门浅水道","由外海进入古台江内海"],
    tide:["paper","1661年4月底 · 古鹿耳门","借涨潮行船","船队穿过浅水道"],
    landing:["paper","古台江内海东侧 · 禾寮港","大队从内海一侧上岸","扎营于赤崁附近"],
    twoForts:["paper","1661年5月 · 台江两侧","赤崁先降","热兰遮城还在荷军手里"],
    shelter:["memory","安平 · 大员市镇","一些荷方居民入堡避战","守军与眷属都在围城中"],
    siege:["paper","热兰遮城 · 围困拉长","堡内等援船","城外筹粮"],
    elders:["archive","荷方记述 · 台南村社","新港的长老去见郑成功","附近村社作出各自选择"],
    grain:["archive","《从征实录》· 杨英","查存粮、到村社买粮","马信等所部仍在围城"],
    plots:["paper","围城时 · 各镇分驻","士卒开田屯垦","军粮盼能从田里接上"],
    relief:["paper","1661年下半年 · 大员港","巴达维亚援船抵达","运来粮食和军火"],
    reliefFails:["paper","援船抵达以后","反击未能解围","后来载走部分平民"],
    outwork:["paper","1662年1月 · 热兰遮城外","乌特勒支堡遭炮击","守军退出城外高地"],
    negotiation:["archive","外围炮垒失守之后","城堡更难坚守","荷方遣使议和"],
    treaty:["archive","1662年2月1日 · 大员","双方议定开城条约","城堡、船只与撤离列入条款"],
    handover:["paper","开城 · 主堡交接","热兰遮城由郑军接收","守军及民眷依条约撤离"],
    peopleLeave:["archive","荷文条约 · 第九条","归还战争中被俘的人","包括妇女、儿童及被奴役者"],
    supplies:["archive","荷文条约 · 候船与转运","郑方安排小船转运","候船者可以买食物"],
    departure:["paper","从大员出海 · 撤离目的地","巴达维亚","在今印度尼西亚雅加达"],
    county:["archive","1661年围城期间 · 赤崁","设承天府","下设天兴、万年两县"],
    land:["paper","郑氏接管后 · 田地","一些原公司田地转为官田","同时还有各镇分驻屯田"],
    rule:["archive","《从征实录》所载规条","现耕田不能随便圈占","开垦仍影响其他土地用途"],
    hunting:["paper","开垦以后 · 村社","一些旧猎场变成田地","居民生活和用地随之改变"],
    relic:["memory","今天还能看什么","安平的热兰遮堡旧墙","博物馆收藏条约翻拍"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-zeelandia-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const fade=node=>move(node,[{opacity:.10},{opacity:1}],{duration:680,easing:"ease-out"});
    function trace(d,style="arrow"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:1100,easing:"ease-out"});
    }
    const quay=(x,y,kind)=>svg(layer,"rect",{x,y,width:107,height:28,rx:4,class:"tour-ql-"+kind});
    function boat(drift){
      const ship=ink("M20 101h78l-17 14H34zm30 0V65l37 28H50","sand");
      if(drift)move(ship,[{transform:"translate(-7px,2px)"},{transform:"translate(5px,-2px)"},{transform:"none"}],
        {duration:1700,easing:"ease-in-out"});
      trace("M18 123q12-5 24 0t24 0t24 0","seam");
    }
    if(["bay","tide","landing"].includes(state)){
      ink("M12 43h316v60H12z","water");
      ink("M115 44h31l-13 16-19-1zm16 33 28 8-8 16h-30zM258 45h69v57h-55l-16-24 13-11z","sand");
      label(56,66,"外海");
      label(194,58,"古台江内海");
      trace(state==="landing"?"M74 77H131Q166 68 185 76H266m-7-5 7 5-7 5":"M74 77h56q14-10 34-5m-7-6 7 6-9 2");
      label(114,127,"鹿耳门");
      label(273,127,state==="landing"?"禾寮港上岸":"禾寮港");
      return;
    }
    if(state==="twoForts"||state==="handover"){
      quay(27,58,"warm");
      const second=quay(206,58,state==="handover"?"warm":"water");
      if(state==="handover")fade(second);
      label(80,77,"赤崁 · 先降");
      label(259,77,state==="handover"?"热兰遮城 · 接收":"热兰遮城 · 荷守");
      label(170,111,state==="handover"?"城堡交出，人员另行撤离":"隔着古台江，城堡分属两方");
      return;
    }
    if(state==="departure"){
      quay(27,56,"sand");
      quay(207,83,"water");
      label(80,74,"大员");
      label(261,102,"巴达维亚");
      trace("M137 70q28 22 66 25m-7-7 7 7-8 4");
      label(169,131,"南航 · 今雅加达，图外");
      return;
    }
    if(["harbor","wind","relief","reliefFails","supplies"].includes(state)){
      boat(true);
    }else if(state==="outwork"||state==="siege"){
      ink("M23 118V72h19v10h30V72h17v46zM46 118V99h19v19","sand");
      trace("M18 127h78","seam");
    }else if(["plots","land","hunting"].includes(state)){
      ink("M21 70l58-7 18 49-72 10z","land");
      trace("M30 81l54-7m-51 22 55-8m-53 22 55-8","seam");
    }else if(state==="relic"){
      fade(ink("M20 121V74h14v7h17v-8h17v8h15v-9h13v49z","sand"));
      trace("M25 96h65m-65 13h65","seam");
    }else{
      ink("M27 61h49l13 13v53H27zm49 0v13h13","paper");
      trace("M36 81h33m-33 10h43m-43 11h34m-34 10h38","ink");
    }
    label(215,82,title,title.length>12?"label":"heading");
    label(215,113,detail);
  }
  window.tourZeelandiaStage={cards,draw};
})();
