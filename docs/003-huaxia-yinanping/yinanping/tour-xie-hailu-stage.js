(() => {
  "use strict";

  const cards={
    sources:["paper","读这段故事的两种材料","《海录序》","官府公文 · 商铺与房租"],
    storm:["paper","杨炳南序 · 海上遇险","商船遇风翻覆","出事海域未详"],
    rescue:["paper","杨炳南序 · 遇到外洋商船","有人将他救起","谢清高跟着这条船继续出海"],
    unknown:["paper","史料界限","救人的水手没有留下姓名","施救的船只和地点也不详"],
    voyages:["paper","随商船往来","岛屿 · 关口 · 物产","到一处，学一处的说话"],
    fourteen:["archive","杨炳南序 · 远航时间","书序记十四年","各年的行程没有列出"],
    southwest:["paper","万山 · 西南来风","从西南面吹来","船在东澳避风"],
    northeast:["paper","万山 · 东北来风","从东北面吹来","船在西澳避风"],
    chart:["archive","《海录》上卷 · 万山条","万山、七洲洋、陵水","书载走向 · 单次航迹未详"],
    deck:["paper","咭囒丹条 · 船上分工","伙长 / 太工 / 清丁","三项工作示意"],
    compass:["paper","商船 · 看罗盘","伙长","指示船该朝哪边走"],
    rudder:["paper","商船 · 操舵","太工","沿指示方向掌舵"],
    cargo:["paper","商船 · 货物出入","清丁","在舱口登记收发"],
    crew:["paper","《海录》留下的船上工作","船主出资，水手办船上事务","船员没有留下姓名"],
    interpreter:["paper","澳门 · 《海录序》","谢清高替人通译","在说不同语言的人之间传话"],
    store:["paper","澳门 · 官府公文","租住铺屋，摆卖杂货","公文记铺屋名为桔仔围"],
    debt:["archive","澳门 · 嘉庆年间公文","借据和房租","香山县与澳葡方面交涉"],
    uncertain:["archive","档案看到哪里","有讨还、追欠的公文","本金最终是否收回未详"],
    meeting:["paper","1820年春 · 澳门","谢清高、杨炳南、李秋田","同乡三人谈起海外见闻"],
    dictation:["paper","杨炳南序 · 口述到纸面","谢清高口述","杨炳南按条笔录"],
    book:["archive","1820年 · 笔录成书","《海录》","谢清高口述 · 杨炳南笔录"],
    pronunciation:["archive","《海录》· 对照书中用字","咭囒丹","用近似汉字留下外地的读音"],
    death:["memory","谢清高的晚年","1821年去世","据后出序文所载"],
    edition:["archive","1851年 · 所见刊本","海山仙馆丛书本","序、目录和正文仍可读"],
    distinction:["paper","书里能找到两类材料","亲历的见闻","听来的消息"],
    readers:["archive","后来读者 · 珠江口内外","林则徐读过《海录》","魏源编《海国图志》时采用"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const lift=(node,x,y,duration)=>move(node,[{opacity:.13,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration,easing:"ease-out"});
    const drawLine=(d,style)=> {
      const trace=line(d,style);
      trace.setAttribute("pathLength","1");
      move(trace,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:1000,easing:"ease-out"});
    };
    const sail="M24 107h94l-17 18H45zM65 106V60l28 31H65 M65 66 44 94h21";
    const fullShip=["deck","compass","rudder","cargo","crew"].includes(state);
    if(fullShip){
      const slots=[
        ["compass",37,"罗盘","伙长","M59 72a11 11 0 1 0 0 22 11 11 0 1 0 0-22zm-4 15 8-8"],
        ["rudder",37,"舵","太工","M178 75v19m0-13 10-4v12l-10 5"],
        ["cargo",37,"货物簿","清丁","M278 76h19v17h-19zm5 4h9m-9 5h9"],
      ];
      line("M27 101H313L293 142H65z","sand");
      line("M58 131h239M110 103v27m118-27v27","seam");
      slots.forEach(([key,width,item,role,icon],i)=>{
        const x=[59,182,289][i];
        const active=state===key;
        if(active)lift(box(x-width,55,width*2,75,"green"),0,6,580);
        line(icon,active?"ink":"seam");
        label(x,117,role,active?"heading":"label");
        label(x,66,item,"small");
      });
      label(177,144,state==="crew"?"工种见原书 · 船员姓名未载":"同一艘船上的三项工作 ｜ 示意","small");
      return;
    }
    if(state==="southwest"||state==="northeast"){
      const fromSouthwest=state==="southwest";
      line("M138 95l-12-16 22-18 30 6 33-8 13 20-26 22-43 5z","sand");
      drawLine(fromSouthwest?"M44 118 94 79m-11 2 11-2-3 10":"M295 67 242 100m12 0-12 0 4-11","arrow");
      const shelterX=fromSouthwest?250:93;
      lift(line(`M${shelterX-10} 112h20l-4 5h-12z`,"green"),0,7,720);
      label(170,87,"岛群示意");
      label(94,135,"西澳",fromSouthwest?"small":"heading");
      label(252,135,"东澳",fromSouthwest?"heading":"small");
      return;
    }
    if(state==="storm"||state==="rescue"){
      if(state==="storm"){
        lift(line("M25 107l83-26-11 24-50 15zM64 93 52 63","sand"),-7,-10,1250);
        drawLine("M18 118q12-8 24 0t24 0t24 0t24 0","arrow");
      }else{
        lift(line(sail,"green"),20,2,1320);
        drawLine("M30 123q13 7 26 0t26 0t26 0","arrow");
      }
    }else if(state==="distinction"||state==="dictation"){
      const left=state==="dictation"?"谢清高":"亲历见闻";
      const right=state==="dictation"?"杨炳南":"转述消息";
      lift(box(24,66,116,66,"sand"),-10,0,680);
      lift(box(200,66,116,66,"green"),10,0,820);
      label(82,91,left,"heading");
      label(258,91,right,"heading");
      label(82,114,state==="dictation"?"讲海路":"在场经验");
      label(258,114,state==="dictation"?"按条记下来":"资料须对读");
      if(state==="dictation")drawLine("M145 99h48m-9-6 9 6-9 6","arrow");
      return;
    }else if(state==="store"){
      lift(line("M23 84l44-21 45 21zm9 2h70v41H32zm17 12h38v29H49z","sand"),0,8,740);
      drawLine("M54 112h29m-25-8h6m6 0h7","seam");
    }else{
      lift(line("M26 65h75v63H26zm9 0v63M44 72h44v43H44z","sand"),0,8,760);
      drawLine("M56 80v26m12-26v26m12-26v26","seam");
    }
    label(228,84,title,title.length>12?"label":"heading");
    label(228,116,detail);
  }

  window.tourXieHailuStage={cards,draw};
})();
