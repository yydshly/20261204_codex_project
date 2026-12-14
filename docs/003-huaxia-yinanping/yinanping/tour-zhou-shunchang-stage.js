(() => {
  "use strict";

  const cards={
    agency:["paper","天启年间 · 京师","魏忠贤掌东厂","朝廷用来侦缉的机构"],
    appeal:["paper","苏州府城 · 退居的周顺昌","遇到地方冤屈，他替乡人陈说","《明史》用来解释乡人为何请命"],
    farewell:["paper","魏大中被押经过苏州","周顺昌出面送行","差役将他斥责魏忠贤的事回报"],
    charge:["paper","《明史》记录的指控","倪文焕、李实等先后告发","贿赂等指控，史传记作诬告"],
    coins:["paper","张溥《五人墓碑记》","同社士人凑钱送他上路","盘缠具体数目不详"],
    crowd:["paper","请巡抚与巡按转达民情","文震亨等人去见地方官","聚集位置取苏州府城一带"],
    dispersed:["paper","《明史》· 苏州冲突","差役与人群冲突，府县官劝散","不复原具体街巷与站位"],
    report:["paper","冲突之后 · 苏州到京师","周顺昌到官府，毛一鹭上报","巡抚把冲突报到朝廷"],
    porridge:["paper","朱祖文到京师 · 照料狱中人","史传记朱祖文送粥和汤药","具体谁将东西递进狱中未详"],
    borrow:["paper","京师 · 官府催缴所谓赃款","朱祖文奔走借钱","追缴数目与送行盘缠是两件事"],
    prison:["paper","天启六年六月 · 北京","周顺昌死在狱中","灵柩后来送回苏州"],
    zhuDeath:["paper","周顺昌灵柩归乡后","朱祖文哀痛发病去世","这一后续见于《明史》"],
    rehab:["paper","崇祯即位以后 · 申冤","获追赠，后来追谥忠介","儿子周茂兰上疏，请求建祠"],
    names:["paper","《明史》与张溥碑记保留的姓名","五人被处死","周文元是周顺昌的车夫"],
    burial:["paper","苏州 · 虎丘山塘","当地人请用魏忠贤废祠旧址","五人合葬，墓前立碑"],
    dates:["paper","同一次拘捕 · 两种年次","导览采用《明史》与苏州方志纪年","碑文通行本作丁卯年"],
    inscription:["paper","张溥《五人墓碑记》· 原声"],
    cut:["paper","1641年 · 辽西松锦一带","粮道被截断，明军分头撤守","一部入松山，另有部队向南退"],
    wait:["paper","1642年 · 松山失守","守军等了约半年，援军未到","城破后有人遇害，有人被押走"],
    shun:["paper","1644年 · 北京第一次易手","李自成的大顺军进入北京","后续只用城点显示归属变化"],
    ask:["paper","1644年 · 山海关","吴三桂回守，派使者向清方求援","清军随后由关外入关"],
    qing:["paper","1644年 · 北京第二次易手","清军入关后接掌北京","南明弘光朝廷此后设在南京"],
    aid:["paper","1645年 · 南明守扬州","史可法向各镇求援","清军进城时，援兵仍未赶到"],
    family:["paper","王秀楚《扬州十日记》传本","城破后，这一家人在城里躲避","传本写下夫妻照料受伤兄长"],
  };
  const names=["颜佩韦","杨念如","马杰","沈扬","周文元"];
  const pairs={
    agency:["魏忠贤","东厂 · 侦缉"],appeal:["乡人陈说冤屈","周顺昌代向官府说"],
    farewell:["魏大中被押","周顺昌到场送别"],charge:["告发文书","史传记作诬告"],
    crowd:["文震亨等","请地方官上报"],dispersed:["拘捕现场冲突","府县官劝开人群"],
    report:["周顺昌到官府","毛一鹭向朝廷报"],
    borrow:["追缴所谓赃款","朱祖文奔走借钱"],prison:["京师诏狱","灵柩送回苏州"],
    zhuDeath:["灵柩归乡","朱祖文发病去世"],rehab:["周茂兰上疏","获准建祠"],
    burial:["魏忠贤废祠旧址","五人合葬立碑"],dates:["《明史》1626","碑记通行本 1627"],
    cut:["粮道中断","明军分头退守"],wait:["松山守兵","援军未到"],
    shun:["明 · 北京","大顺 · 入京"],ask:["吴三桂 · 回守","多尔衮 · 接信"],
    qing:["大顺 · 北京","清 · 接掌"],aid:["扬州发出文书","各镇援军未到"],
    family:["夫妇和孩子避险","救护受伤兄长"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-zhou-shunchang-state":state});
    const line=(d,kind="ink",into=art)=>path(into,d,"tour-ql-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-ql-label");
    const enter=(node,x,y,duration=750)=>move(node,[
      {opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function tag(x,y,w,value,accent=false){
      const group=svg(art,"g",{});
      svg(group,"rect",{x,y,width:w,height:26,rx:3,class:accent?"tour-ql-warm":"tour-ql-paper"});
      label(x+w/2,y+18,value,group);
      return group;
    }
    function arrow(d){
      const route=line(d,"arrow");
      route.setAttribute("pathLength","1");
      move(route,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration:900,easing:"ease-out"});
    }

    if(showingQuote){
      line("M37 135V66q58-36 116 0v69z M31 135h128v9H31z","sand");
      label(95,94,"五人之墓");
      const phrases=text.match(/[^，。]+[，。]?/g) || [text];
      phrases.forEach((phrase,index)=>words(art,241,74+index*32,phrase,"tour-zhou-inscription"));
      enter(art,0,7);
      words(panel,17,174,"文字取自张溥碑记，图示不摹原碑","tour-ql-caption");
      return;
    }

    if(state==="coins"){
      line("M21 113q32-12 59-7l48 9 37-8 27-21m-171 27 39 12h99q18-4 44-26m7-38h103v53H210z","paper");
      const coins=svg(art,"g",{"data-object":"travel-money"});
      for(const [x,y] of [[229,79],[248,84],[237,95]]){
        const coin=svg(coins,"g",{});
        svg(coin,"circle",{cx:x,cy:y,r:8,class:"tour-ql-warm"});
        svg(coin,"rect",{x:x-2,y:y-2,width:4,height:4,class:"tour-ql-paper"});
        enter(coin,-36,-19,750+(x-228)*22);
      }
      label(286,91,"盘缠");
      label(110,84,"苏州士人捐助");
    }else if(state==="porridge"){
      const meal=svg(art,"g",{"data-object":"porridge-and-medicine"});
      line("M52 76q32-10 64 0l-7 20q-24 15-50 0zM62 104h44","water",meal);
      line("M68 66q-6-6 0-12m14 13q-7-9 0-14m14 12q-6-7 0-11M137 73h20l3 10 8 13v13h-39V96l8-13z","ink",meal);
      label(108,129,"粥和汤药");
      arrow("M180 86h37l-7-5m7 5-7 5");
      enter(meal,-9,0);
      tag(224,73,94,"狱中周顺昌",true);
    }else if(state==="names"){
      names.forEach((name,index)=>enter(tag(15+index*63,66,58,name,index===4),0,6,680+index*105));
      line("M294 94v14h-37","seam");
      label(239,121,"周顺昌的车夫");
    }else if(state==="dates"){
      tag(19,58,141,pairs.dates[0],true);
      tag(180,58,141,pairs.dates[1]);
      label(89,108,"导览用年");
      label(250,108,"丁卯");
    }else if(state==="family"){
      const shelter=svg(art,"g",{"data-object":"family-shelter"});
      line("M18 105l16-16 9 6 15-18 9 13 9-6 12 20m-69 6h75m7-33h54v44h-54z","land",shelter);
      label(62,131,"草间避险");
      enter(shelter,0,7);
      arrow("M172 96h30l-7-5m7 5-7 5");
      tag(207,82,114,"照料受伤兄长",true);
    }else{
      const [left,right]=pairs[state];
      tag(15,72,143,left);
      arrow(state==="cut"||state==="wait"?"M162 84h6m7 0h4":"M162 84h17l-5-4m5 4-5 4");
      enter(tag(182,72,143,right,true),9,0);
    }
    words(panel,17,153,title,"tour-ql-title");
    words(panel,17,176,detail,"tour-ql-caption");
  }

  window.tourZhouShunchangStage={cards,draw};
})();
