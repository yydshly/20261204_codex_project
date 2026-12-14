(() => {
  "use strict";

  const cards={
    recall:["paper","1621年 · 辽沈失守","朝廷重新起用熊廷弼","辽河以西的广宁仍由明军防守"],
    authority:["paper","1621年 · 辽东经略与巡抚","经略统筹，巡抚掌广宁兵粮","朝廷希望二人一同守辽"],
    rally:["paper","辽阳失守后 · 广宁","王化贞收拢溃兵、招募当地人","据《明史》及他向朝廷的奏报"],
    split:["paper","广宁 / 右屯 · 两处驻地","兵粮与调兵权分落在两处","双方各自上奏，始终意见不一"],
    riverCamps:["paper","王化贞的奏报 · 河上六营","在辽河沿岸分营防守","六格只示营数，不标营址"],
    crossingProposal:["paper","王化贞 · 议渡河进攻","他指望西边援兵和河东接应","箭头展示设想的方向"],
    fragile:["paper","熊廷弼 · 对沿河分兵的判断","一营被击破，其他营寨或受牵动","这是奏疏里的预判"],
    scouts:["paper","熊廷弼 · 广宁外围","河边留巡兵，多设烽火与哨探","营地关系示意"],
    concentrate:["paper","熊廷弼 · 主张集中守兵","大队驻广宁附近，营寨互相支援","河边留少数巡兵和哨探"],
    fort:["paper","1622年 · 西平堡遭围","罗一贯、黑云鹤守堡","堡址与战场只画关系"],
    converge:["paper","两路赴援 · 目标同为西平堡","孙得功等由广宁出兵","熊廷弼另催刘渠所部赴援"],
    failedRelief:["paper","援军在平阳桥遇敌","史传记孙得功等先逃","刘渠、祁秉忠后来战死"],
    fortLost:["paper","西平堡 · 援军未到","罗一贯与黑云鹤未能生还","史传只留下部分军士的名字"],
    rumor:["paper","1622年 · 广宁城里先传来消息","城里传言敌军已到","按《明史》，此时后金军停在沙岭"],
    depart:["paper","广宁 · 王化贞离城","江朝栋将王化贞扶上马","两名仆人步行跟随"],
    occupation:["paper","1622年 · 广宁失守","孙得功等迎后金军进城","在王化贞离开以后"],
    rearGuard:["paper","《明史》 · 大凌河边会合","熊廷弼所领五千人交给王化贞断后","先给逃难的人让出向西南的路"],
    inward:["paper","1622年 · 大凌河至山海关","熊廷弼与韩初命护送逃难者","图中只画退关的总体方向"],
    resettled:["paper","袁崇焕后到前屯 · 安置辽人","部分失去生计的人获得安置安排","史书未记每一家后来住在哪里"],
    jointVerdict:["paper","1622年 · 《明熹宗实录》会审记录","熊廷弼、王化贞皆被判死罪","会审将撤退与不能合力守边列作罪责"],
    linkedCases:["paper","熊廷弼案 · 后来牵连的官员","当局以所谓受贿追究杨涟等人","史书记为构陷"],
    frontierEdict:["paper","1625年 · 熊廷弼处死","传首九边，送往北边军镇示众","经过哪几座城，史传没有逐站列出"],
    differentYears:["paper","同案两人 · 处死时间不同","熊廷弼在天启五年被处死","王化贞到崇祯五年才被处死"],
    collection:["paper","1625年后 · 江夏熊家","官府继续追缴所谓赃款","家产用尽，亲族也受牵连"],
    kin:["paper","《明史》记江夏家属遭遇","熊兆珪自尽，母亲喊冤","两名婢女也被县令责打"],
    stopCollection:["paper","1628年 · 崇祯元年","朝廷诏令停止追缴","归葬还要另等朝廷答复"],
    appealDenied:["paper","崇祯元年秋 · 徐尔一上疏","徐尔一为熊廷弼申冤","朝廷当时没有准奏"],
    original:["paper","1629年 · 韩爌等奏疏"],
    permission:["paper","1629年 · 崇祯二年","朝廷准许熊家归葬","旧县志记墓在纸坊驿一带"],
    present:["paper","今天 · 武汉江夏纸坊城南","熊廷弼公园有熊公祠和雕塑","地图另标旧志所记归葬区域"],
  };
  const pairs={
    recall:["沈阳、辽阳失守","熊廷弼再任"],authority:["熊廷弼 · 经略","王化贞 · 巡抚"],
    rally:["溃散的明军士卒","广宁收拢与招募"],split:["右屯 · 经略驻地","广宁 · 巡抚驻地"],
    crossingProposal:["西边援兵（所望）","河东接应（所望）"],scouts:["辽河一线 · 巡哨","广宁 · 主力"],
    fort:["后金围西平堡","罗一贯等守城"],failedRelief:["援兵遇敌散去","西平堡孤立"],
    fortLost:["待援未至","两名守将战死"],depart:["江朝栋扶人上马","两名仆人跟随"],
    occupation:["王化贞先离城","后金军后入城"],rearGuard:["五千兵断后","护送军民入关"],
    inward:["大凌河会合","西南退向山海关"],resettled:["辽人失去生计","前屯安排安置"],
    jointVerdict:["熊廷弼 · 判死","王化贞 · 判死"],linkedCases:["所谓收受贿赂","杨涟等受牵连"],
    frontierEdict:["京师处死","传首边镇"],differentYears:["1625 · 熊廷弼","1632 · 王化贞"],
    collection:["京都下令追缴","江夏熊家受牵连"],kin:["熊兆珪自尽","母亲喊冤"],
    stopCollection:["追缴家产","下诏停止"],appealDenied:["徐尔一申冤","当时未准奏"],
    permission:["1628 · 停止追缴","1629 · 准予归葬"],present:["旧志 · 纸坊驿","今 · 熊廷弼公园"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-xiong-tingbi-state":state});
    const paint=(d,kind="ink",into=art)=>path(into,d,"tour-ql-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-ql-label");
    const enter=(node,delay=0,duration=680)=>move(node,[
      {opacity:0,transform:"translate(0 5px)"},{opacity:1,transform:"none"},
    ],{duration,delay,easing:"ease-out"});
    function tag(x,y,width,value,accent=false){
      const group=svg(art,"g",{});
      svg(group,"rect",{x,y,width,height:25,rx:3,class:accent?"tour-ql-warm":"tour-ql-paper"});
      label(x+width/2,y+17,value,group);
      return group;
    }
    function arrow(d,delay=0){
      const path=paint(d,"arrow");
      path.setAttribute("pathLength","1");
      move(path,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration:820,delay,easing:"ease-out"});
    }

    if(showingQuote){
      paint("M27 52q144-14 286 0v80q-144-12-286 0z","paper");
      const phrases=text.match(/[^，。]+[，。]?/g) || [text];
      phrases.forEach((phrase,index)=>words(art,170,82+index*28,phrase,"tour-zhou-inscription"));
      words(panel,17,174,"《明史》卷二五九收录的奏疏节引","tour-ql-caption");
      enter(art);
      return;
    }

    if(state==="riverCamps"||state==="fragile"||state==="concentrate"){
      paint("M17 76q52-10 101-1 51 9 104-3t102 2v17q-47-9-93 2-60 13-112 0t-102 0z","water");
      label(51,87,"辽河");
      if(state==="concentrate"){
        tag(16,49,94,"广宁大队",true);
        paint("M22 108h19v15H22zM61 108h19v15H61zM43 115h15m-4-3 4 3-4 3","land");
        label(192,114,"河边 · 巡兵、烽火哨");
        arrow("M116 61h78l-7-5m7 5-7 5");
      }else{
        for(let index=0;index<6;index++){
          const x=69+index*42;
          const camp=svg(art,"g",{"data-camp":index+1});
          paint("M"+x+" 50h21v16h-21z","warm",camp);
          label(x+10.5,62,String(index+1),camp);
          if(state==="riverCamps")enter(camp,index*120);
          if(state==="fragile")move(camp,[{opacity:1},{opacity:index ? .35 : .15}],
            {duration:350,delay:index*135,easing:"ease-out"});
        }
        if(state==="fragile")label(172,116,"一营出事，后续营寨容易受牵动");
        else label(172,116,"河沿六营 · 仅示营数");
      }
    }else if(state==="converge"){
      tag(16,46,126,"广宁 · 孙得功等");
      tag(16,99,126,"另一路 · 刘渠");
      arrow("M148 58q24 0 59 27l-9-2m9 2-4-8");
      arrow("M148 111q24 0 59-25l-9 2m9-2-3 8",180);
      enter(tag(216,72,105,"西平堡",true),480);
    }else if(state==="rumor"){
      tag(20,59,131,"实际 · 仍在沙岭");
      enter(tag(177,59,145,"城内 · 已传敌至",true));
      paint("M55 106h71m80 0h77","seam");
      label(168,125,"消息先传到，人群已开始出城");
    }else{
      const [left,right]=pairs[state];
      tag(15,71,143,left);
      arrow("M163 84h15l-5-4m5 4-5 4");
      enter(tag(182,71,143,right,true));
    }
    words(panel,17,153,title,"tour-ql-title");
    words(panel,17,176,detail,"tour-ql-caption");
  }

  window.tourXiongTingbiStage={cards,draw};
})();
