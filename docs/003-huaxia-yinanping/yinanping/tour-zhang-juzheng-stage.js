(() => {
  "use strict";

  const cards={
    succession:["court","1572年 · 新君即位","隆庆去世，朱翊钧继位","新年号为万历"],
    origin:["court","江陵 · 今荆州古城","张居正的家乡","曾给还是裕王的隆庆皇帝讲读"],
    cabinet:["court","1572年 · 内阁","高拱离开内阁，张居正居首","首辅是内阁中居首的大学士"],
    authority:["court","万历初年 · 宫内与内阁","李太后、冯保、张居正","冯保掌司礼监，张居正主持朝政"],
    dispatch:["audit","张居正《考成疏》· 为什么立这条规矩","朝廷发了文，还要查有没有办","奏疏举出久拖、瞒报和只回空文的问题"],
    deadline:["audit","《考成疏》· 定期限","按地方远近和事情缓急定日子","记下交办事项与原定期限"],
    checkoff:["audit","《考成疏》· 查回报","办完一件，册上销一件","到期未完成的还要继续查"],
    registers:["audit","《考成疏》· 三处留册","部院、六科和内阁都能查到同一件事","六科负责稽查，内阁可以复查"],
    review:["audit","《考成疏》· 谁来追问","地方迟办，部院督查","部院瞒报，六科查；六科瞒报，内阁查"],
    treasury:["finance","京师 · 户部太仓银库","宫里常从太仓支取银钱","这里说的是朝廷银库"],
    balance:["finance","《明史》· 张居正进呈数目","账上收入赶不上开销","图示收支关系，无金额比例"],
    desk:["finance","《明史》· 张居正的请求","把钱粮账册放在座旁","请皇帝随时翻阅，量入为出"],
    weave:["finance","南直隶 · 苏州府、松江府","两府为宫廷办织造","图中织机只示意这项供应"],
    reduce:["finance","《明史》· 张居正面请","苏、松织造减去大半","本传只记裁减幅度，没有给每户工钱"],
    quote:["finance","《明史》· 张居正请裁宫用"],
    survey:["land","万历七年 · 福州府","丈量官田和民田","清丈是重新量地并记入册"],
    unlisted:["land","万历清丈 · 土地和簿册","把地块和册上的登记对起来","示意被瞒报的一块田如何进入册子"],
    arrears:["land","《明史》· 地方追查欠赋","朝廷催地方查拖欠","查田和追欠是两件不同的事"],
    receipts:["land","《明史》· 财政效应","赋较能如期交来，国库渐充","史书所记为整体变化"],
    merge:["land","《明史·食货志》· 一条鞭法","把多项税和差役合在一起算","不同地方的旧做法和实施时间有差别"],
    silver:["land","一条鞭 · 多项税役折收银两","不少项目改收银子","此处演示合并与折银，未填写具体金额"],
    continues:["land","山西 · 张居正去世后的例子","山西有地方继续推行条鞭","地方实施有先后，办法没有同时停止"],
    mourning:["mourning","1577年 · 父丧","按礼应离任守丧","朝廷另作留任处置"],
    stay:["mourning","1577年 · 夺情留任","穿素服入阁办事","有大臣认为他应守完父丧"],
    dissent:["mourning","《明史》· 官员反对夺情","吴中行、赵用贤等上疏","反对者按名见于本传"],
    penalty:["mourning","《明史》· 廷杖与贬斥","反对夺情者受到处罚","这里仅展示上疏与处置的结果"],
    return:["mourning","1578年 · 葬父后返京","江陵、襄阳、南阳、北京","路线只连史书节点，具体路径未详"],
    honor:["case","1582年 · 张居正病逝","朝廷起初给他谥号文忠","生前万历帝曾以师礼相待"],
    fengbao:["case","张居正病逝后 · 宫廷人事变化","冯保被贬南京，家财没收","言官继续追论张居正任上的事"],
    report:["case","《明史》· 辽王府财物之争","有人告发王府财物入张家","辽王府在荆州；这里呈现的是指控"],
    stripped:["case","万历朝 · 朝廷追夺","官爵和谥号被夺","对张居正的追论逐步扩及家属"],
    order:["case","1584年 · 查抄令","张诚、丘橓等奉命到江陵","一位是内侍，一位是刑部侍郎"],
    registerHouse:["house","《明史》· 江陵张家","地方官先登记家中人口","此时钦差尚未到荆州"],
    sealed:["house","《明史》· 张家宅门","地方官把门封住","院落轮廓仅用来说明封门"],
    deaths:["house","《明史》· 门再开时","史书记有十余人饿死","这些人的姓名大多没有记下"],
    interrogation:["house","《明史》· 张敬修受讯","严刑追问藏银去向","张敬修是张居正的长子"],
    son:["house","《明史》· 张敬修","张敬修后来自尽","史书把他的死与逼讯连在一起记述"],
    different:["house","案卷和查抄记录 · 两种材料","供称的藏银数与查获的财物分开看","供词与清单各自成册，来源不同"],
    petition:["release","京师 · 大臣上疏求缓","申时行、六卿等与潘季驯先后进言","潘季驯当时任刑部尚书"],
    allowance:["release","《明史》· 留给张母的田宅","一处空宅、十顷田","供张居正的老母生活"],
    exile:["release","《明史》· 张家仍有人受罚","张居易、张嗣修被发戍","具体戍地与路线从略"],
    restored:["release","明熹宗朝 · 朝廷复官","恢复张居正原官，准予葬祭","文书上恢复的是官衔和荣典"],
    memory:["memory","今天 · 荆州古城东门内","张居正故居陈列","以现代陈列点标注，未指认查抄院落"],
    aftermath:["memory","两件留下来的事","账册记下施政，传记记下查抄","在江陵的叙事里也有他的家人"],
  };
  const chains={
    succession:["隆庆去世","朱翊钧继位","年号万历"],
    cabinet:["高拱离阁","张居正入主","成为首辅"],
    authority:["李太后","冯保・司礼监","张居正・内阁"],
    dispatch:["京师发文","地方承办","朝廷查回报"],
    review:["部院查地方","六科查部院","内阁查六科"],
    treasury:["户部管库","太仓银库","宫中取用"],
    receipts:["催查赋税","地方按期输赋","国库渐充"],
    merge:["税","差役","合项核算"],
    silver:["合并赋役","若干项折银","交纳官府"],
    continues:["地方量地","山西等地折征","张氏死后仍行"],
    mourning:["父亲去世","按礼离任","回乡守丧"],
    stay:["朝廷准夺情","穿素服","仍入阁办事"],
    dissent:["吴中行等","上疏反对","朝廷处置"],
    penalty:["反对夺情","廷杖","贬斥"],
    return:["江陵","襄阳、南阳","返京"],
    fengbao:["冯保获罪","谪居南京","家产没收"],
    report:["辽王府","财物去向","有人告发张家"],
    order:["万历下令","张诚、丘橓","南下江陵"],
    interrogation:["张敬修","逼讯藏银","有人被牵连"],
    petition:["江陵消息","大臣求缓","奏疏递到京师"],
    exile:["弟弟张居易","儿子张嗣修","仍被发戍"],
    restored:["明熹宗朝","恢复原官","准予葬祭"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const drawPath=(d,kind="ink",into=art)=>path(into,d,"tour-zj-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-zj-label");
    const enter=(node,x=0,y=8,duration=830)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function ledger(x,y,width=66,attributes={}){
      const anchor=svg(art,"g",{transform:`translate(${x} ${y})`});
      const g=svg(anchor,"g",attributes);
      svg(g,"rect",{x:0,y:0,width,height:62,rx:2,class:"tour-zj-paper"});
      drawPath(`M11 1v60M19 14h${width-27}m-${width-27} 12h${width-27}m-${width-27} 12h${width-27}m-${width-27} 12h${width-27}`,"rules",g);
      return g;
    }
    function doorway(x,y,closed){
      const g=svg(art,"g",{transform:`translate(${x} ${y})`,"data-house-door":closed?"sealed":"open"});
      drawPath("M-55-18L0-42l55 24zM-43-18v52m86-52v52m-96 0h106","wood",g);
      drawPath(closed?"M-34-17h68v49h-68zM0-16v48":"M-34-17l15 8v32l-15 9zm68 0L19-9v32l15 9z","ink",g);
      return g;
    }
    const chain=chains[state];
    if(showingQuote){
      drawPath("M16 48q152-7 308 0v78q-156-7-308 0z","paper");
      const boundary=text.indexOf("、赏赉");
      const split=boundary<0?text.indexOf("，")+1:boundary+1;
      words(art,170,80,text.slice(0,split),"tour-zj-quote");
      words(art,170,109,text.slice(split),"tour-zj-quote");
      enter(art,0,6);
      words(panel,17,166,"《明史·张居正传》","tour-zj-caption");
      return;
    } else if(chain){
      chain.forEach((line,i)=>{
        const x=15+i*107;
        const node=svg(art,"g",{"data-reform-step":i+1});
        svg(node,"rect",{x,y:54,width:96,height:40,rx:3,class:i===2?"tour-zj-result":"tour-zj-paper"});
        label(x+48,79,line,node);
        if(i<2)drawPath(`M${x+98} 74h7l-3-3m3 3-3 3`,"arrow");
        if(i===2)enter(node,8,0,920);
      });
    } else if(["deadline","checkoff","registers"].includes(state)){
      const names=state==="registers"?["部院底册","六科核销","内阁备查"]:["交办事项","原定期限","核办结果"];
      names.forEach((name,i)=>{
        const x=28+i*106;
        const book=ledger(x,47,66,{"data-register":name});
        label(x+33,125,name);
        if(state==="registers")enter(book,-11*i,5,550+230*i);
        else if(i===(state==="deadline"?1:2)){
          const mark=drawPath(state==="deadline"?"M21 17h32v22H21z":"M27 36l7 8 17-21","mark",book);
          enter(mark,0,7);
        }
      });
    } else if(state==="survey" || state==="unlisted" || state==="arrears"){
      const parcels=[
        "M28 48h61l-8 33H23z","M97 48h57v33H89z","M23 87h56l-6 28H19z","M88 87h66v28H80z",
      ];
      parcels.forEach((shape,index)=>drawPath(shape,index===3 && state==="unlisted"?"undercount":"field"));
      drawPath("M20 125h137m-121-7v7m20-11v11m20-7v7m20-11v11m20-7v7m20-11v11","rules");
      ledger(232,49,68,{"data-register":"田亩册"});
      const entry=drawPath("M169 87h49l-8-5m8 5-8 5","arrow");
      enter(entry,-21,0,1100);
      label(264,129,"田亩册");
    } else if(state==="balance" || state==="desk"){
      ledger(133,49,74,{"data-register":"户部收支"});
      label(76,77,"一年收入");
      label(263,77,"宫中开销");
      if(state==="balance")words(art,169,132,"收入不敷开销","tour-zj-centered");
      else drawPath("M49 113h242m-222 0v16m202-16v16","wood");
    } else if(state==="weave" || state==="reduce"){
      const cloth=svg(art,"g",{"data-loom":"court"});
      drawPath("M93 52h152m-141 0v68m129-68v68m-133-12h138m-127-38h116m-83-18v56m14-56v56m14-56v56m14-56v56m14-56v56","ink",cloth);
      drawPath("M114 75h112v16H114z","field",cloth);
      if(state==="reduce"){
        const cut=svg(art,"g",{"data-loom":"reduced"});
        drawPath("M261 57v34m-6-6 6 6 6-6","arrow",cut);
        label(265,112,"裁减",cut);
        enter(cut,0,-10,1000);
      }
    } else if(state==="different"){
      ledger(60,51,76,{"data-evidence":"confession"});
      ledger(204,51,76,{"data-evidence":"inventory"});
      words(art,170,87,"≠","tour-zj-centered");
      label(98,133,"逼讯供词");
      label(242,133,"查抄清单");
    } else if(["registerHouse","sealed","deaths","son","allowance"].includes(state)){
      const closed=state==="registerHouse" || state==="sealed";
      const door=doorway(170,91,closed);
      if(state==="sealed"){
        const strip=drawPath("M-29 7l56 2v8l-56-2z","seal",door);
        enter(strip,0,-12,950);
      }
      if(state==="registerHouse")ledger(35,52,49,{"data-register":"家口册"});
      if(state==="deaths" || state==="son")drawPath("M31 121h80m118 0h80","rules");
      if(state==="allowance"){
        label(62,110,"一处空宅");
        label(277,110,"十顷田");
      }
    } else if(state==="honor" || state==="stripped"){
      const book=ledger(128,48,84);
      const title=svg(book,"g",{"data-honor":state});
      words(title,47,39,"文忠","tour-zj-centered");
      if(state==="stripped")enter(drawPath("M13 56l62-40","seal",book),0,0);
    } else if(state==="memory" || state==="aftermath"){
      doorway(85,90,false);
      ledger(232,48,69);
      label(265,130,"记载");
    } else {
      drawPath("M15 101q60-26 122 0t115-5 72-7v29H15z","water");
      doorway(169,74,false);
      label(239,125,"江陵古城");
    }
    words(panel,17,153,title,"tour-zj-title");
    words(panel,17,176,detail,"tour-zj-caption");
  }

  window.tourZhangJuzhengStage={cards,draw};
})();
