(() => {
  "use strict";

  const cards={
    commands:["paper","弘光朝 · 江北各镇","各镇有自己的主将","史可法在扬州督师，调兵困难"],
    noReinforcement:["paper","南京 · 调兵方向","兵力调去迎击左氏部队","史可法没有等来南京的援军"],
    appeal:["archive","《明史》· 扬州告急","史可法向江北各镇求援","画面为文书示意"],
    leaving:["paper","《明史》· 城中出逃","有人从城门涌出","舟船很快就找不到了"],
    twoGates:["paper","《明史》· 城门分守","史可法守旧城西门","刘肇基守北门"],
    fewer:["paper","《明史》· 城外有军出降","李栖凤、高岐凤带人出城","城中守备人手更少"],
    besieged:["paper","1645年农历四月 · 围城","清军围城，招降未成","内外相对方向示意"],
    breach:["paper","四月廿五 · 旧城西北角","《明史》记炮击城角","这一天扬州失守"],
    defenders:["memory","《明史》· 城内仍有抵抗","刘肇基、乙邦才、马应魁等","史传记下将领，士卒多未具名"],
    closedDoors:["memory","《扬州十日记》· 城门之后","杀戮与掳掠落到城里","居民开始四处找藏身处"],
    voice:["archive","《扬州十日记》· 传本转写","署名王秀楚","从一户人家的记录读起"],
    family:["paper","四月廿七 · 一家人躲藏","妻子先找到藏身处","夫妻和孩子彭儿躲进旧瓦乱草"],
    water:["paper","四月廿七 · 彭儿口渴","用瓦片从沟里舀一点水","物件按传本文字示意"],
    missingFamily:["memory","四月廿七晚 · 亲人失散","嫂子被掳 · 侄儿不见","他们此后去了哪里，传本未详"],
    helper:["memory","四月廿八 · 淇妪","有人问起藏身处","她没有把其他人交代出去"],
    notice:["archive","五月初二 · 城中告示","传本记新官出示安民","未按原样复原告示"],
    burial:["memory","五月初二 · 收殓","传本记寺院僧人奉命","去收殓无人收拾的死者"],
    grain:["paper","五月初三 · 发放军粮","旧存军粮用来放赈","传本记米很快被领空"],
    distribution:["paper","五月初三 · 缺口关","王秀楚与洪妪领米","领粮点位未详"],
    scarcity:["paper","五月初三 · 缺口关","有人往返，老弱很难领到","传本记伤者也有人空手而归"],
    survivors:["memory","五月初五 · 有人走出藏处","出来的人相见","一时说不出话"],
    brother:["memory","五月初五 · 王家的后续","大哥伤重去世","出自传本该日所记"],
    militaryRecord:["archive","《清世祖实录》· 多铎奏报","出兵 · 渡淮 · 城池易手","军情、统属与官军结局"],
    familyRecord:["archive","《扬州十日记》· 署名自述","找藏处 · 舀水 · 领粮","一户经历与途中所见"],
    reported:["archive","《扬州十日记》· 传本内转记","提到焚尸簿的数字","全城死难总数无法据此确定"],
    comparison:["archive","同一段历史的不同记法","亲历叙述 / 转记统计","证据能说明的范围不同"],
    edition:["archive","日本东北大学附属图书馆 · 馆藏","《扬州十日记》抄本","嘉永六年，1853年"],
    robe:["memory","《明史》· 次年葬衣冠","袍与笏 · 梅花岭","家人未能辨出遗体"],
    memorial:["memory","今日寻迹 · 梅花岭","史可法纪念馆","扬州广储门外街24号"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-yangzhou-state":state});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const fade=(node,options={})=>move(node,[{opacity:.15},{opacity:1}],{duration:650,easing:"ease-out",...options});
    function drawLine(d,style="arrow"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],{duration:1100,easing:"ease-out"});
    }
    function chip(x,y,width,value,style="paper"){
      const item=svg(layer,"g");
      svg(item,"rect",{x,y,width,height:24,rx:4,class:"tour-ql-"+style});
      words(item,x+width/2,y+16,value,"tour-ql-label");
      return item;
    }
    function paper(x,y){
      const sheet=svg(layer,"g",{transform:`translate(${x} ${y})`});
      ink("M0 0h43l11 11v50H0zm43 0v11h11","paper",sheet);
      ink("M9 16h26m-26 8h36m-36 8h32m-32 8h29m-29 8h24","ink",sheet);
      return sheet;
    }
    function resident(x,y){
      const subject=svg(layer,"g",{transform:`translate(${x} ${y})`});
      svg(subject,"circle",{cx:0,cy:0,r:5,class:"tour-ql-cloth"});
      ink("M-9 22l3-13q6-4 12 0l3 13z","cloth",subject);
      return subject;
    }
    function rice(x,y){
      const vessel=svg(layer,"g",{transform:`translate(${x} ${y})`});
      ink("M0 7q17-17 38 0l-7 14H7z","sand",vessel);
      ink("M0 7h38m-29 15h20","ink",vessel);
      return vessel;
    }

    if(["twoGates","besieged","breach"].includes(state)){
      ink("M62 46h63v61H62z","sand");
      ink("M134 48h61v59h-61z","paper");
      ink("M129 44q-6 15 0 31t0 37","water");
      label(91,81,"旧城");
      label(164,81,"新城");
      if(state==="twoGates"){
        drawLine("M31 78h27m-6-4 6 4-6 4M94 68V49m-4 6 4-6 4 6");
        label(261,67,"史可法守西门");
        label(261,96,"刘肇基守北门");
      }else if(state==="besieged"){
        ink("M45 73c0-24 28-33 82-33s80 14 80 34-23 41-81 41-81-16-81-42z","seam");
        label(269,65,"清军围城");
        label(269,95,"招降未成");
      }else{
        drawLine("M36 52l19 9m-7-10 7 10-11 1","arrow");
        fade(ink("M64 49l9 8m-9 0 9-8","seam"));
        label(258,64,"旧城西北角");
        label(258,94,"四月廿五失守");
      }
      return;
    }
    if(["family","water","closedDoors","missingFamily","helper","leaving","survivors","brother"].includes(state)){
      if(state==="water"){
        ink("M18 104q20-10 38 0t38 0m-63 9q20-9 43 0","arrow");
        const tile=ink("M34 75q16 19 44 10l-8 9q-23 7-36-19z","sand");
        move(tile,[{transform:"translateY(5px)"},{transform:"translateY(-7px)"},{transform:"none"}],{duration:1500,easing:"ease-in-out"});
      }else if(state==="leaving"){
        ink("M14 87h78l-15 16H29zm40-36v33l26-8z","sand");
        drawLine("M22 114h72","arrow");
      }else if(["family","helper","survivors"].includes(state)){
        fade(resident(38,74));
        fade(resident(65,74),{delay:170});
        if(state==="family")fade(resident(51,92),{delay:340});
        ink("M16 110l10-9 6 9m36 0 10-13 8 13","seam");
      }else{
        ink("M24 112V62h56v50m-29-48v46m-28-48 29-15 29 15m-44 22h6m17 0h6","ink");
      }
      label(213,69,title,"heading");
      label(213,103,detail);
      return;
    }
    if(["grain","distribution","scarcity"].includes(state)){
      fade(rice(26,69));
      if(state==="scarcity"){
        ink("M74 79h27m-8-5 8 5-8 5m-10 8-6 9m6 0-6-9","seam");
      }else{
        drawLine("M78 81h28m-7-5 7 5-7 5");
      }
      label(217,69,title,"heading");
      label(217,103,detail);
      return;
    }
    if(state==="comparison"){
      fade(chip(21,56,132,"所见 · 家人避难","land"));
      fade(chip(184,56,136,"转记 · 簿册统计","warm"),{delay:210});
      ink("M169 48v48","seam");
      label(170,108,"两处文字能说明的范围不同");
      return;
    }
    if(state==="robe" || state==="memorial"){
      if(state==="robe"){
        fade(ink("M40 51h30l23 23-13 10-10-10v34H42V75L29 84 17 72z","cloth"));
        ink("M89 89l8-23 6 2-7 24z","paper");
      }else{
        ink("M18 73h84L68 49H48zm9 0v35h67V73m-41 35V84h16v24m-51 3h85","ink");
      }
      label(215,69,title,"heading");
      label(215,103,detail);
      return;
    }

    fade(paper(26,49));
    if(["appeal","noReinforcement","notice"].includes(state))drawLine("M82 82h22m-7-5 7 5-7 5");
    label(214,69,title,"heading");
    label(214,103,detail);
  }

  window.tourYangzhouStage={cards,draw};
})();
