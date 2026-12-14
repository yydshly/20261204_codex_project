(() => {
  "use strict";

  const cards={
    loss:["cities","1621年 · 辽沈战局","沈阳守将与赴援军士死伤","后金军继续南下辽阳"],
    twoCities:["cities","1621年 · 两座重镇相继失守","沈阳先失，辽阳后失","辽阳城破，辽东经略袁应泰死于城中"],
    gate:["border","1621年 · 鸭绿江边的镇江","镇江有人接应毛文龙","陈良策见于相关载记，百姓名单不全"],
    across:["border","《光海君日记》· 义州府尹报告","对岸义州把消息报向朝鲜朝廷","记录写到城内接应"],
    withdraw:["border","1621年以后 · 陆上转向海上","明军没能长期守住镇江","毛文龙后来以皮岛为主要驻地"],
    waiting:["shore","《明熹宗实录》卷二十七 · 梁之垣转述","金州一带的辽民盼明军登岸","朱世仲等见于奏报，后来如何未详"],
    base:["shore","鸭绿江口以东 · 椵岛","明朝也称皮岛，东江镇驻地","海岛是辽东军民的落脚处之一"],
    farm:["shore","皮岛与周围海岛 · 就地谋生","有人开地耕作","田垄只示意岛上屯垦"],
    recruit:["shore","东江镇 · 招集辽民","有人从辽民编入军伍","种田和应役都发生在这一带"],
    supply:["shore","岛上口粮 · 还要外地接济","海运粮来自山东等地","近处朝鲜也担负供粮压力"],
    burden:["shore","从朝鲜记载看 · 岛粮","朝鲜方面也要供粮","《明史》记朝鲜请改由山东运粮"],
    suspect:["paper","1622年 · 要不要许辽民渡海","有人疑心混有后金眼线","毛文龙在奏疏中为渡海辽民辩护"],
    family:["paper","1622年 · 安置家属的提案","选壮丁入伍，家属经登州安置","只展示奏议提出的去向"],
    pending:["paper","明廷收到的处置意见","把奏疏交有关部门商议","这一条实录未记哪些家属已到登州"],
    muster:["books","1628年 · 黄中色查饷","查核兵员，关系到粮饷","管饷官把实际查到的人数列入核验"],
    register:["books","《崇祯长编》· 毛文龙奏报","毛文龙说，本次只核了皮岛","这是他在奏报里提出的查验范围"],
    elsewhere:["books","《崇祯长编》· 争在点验范围","其他岛、出哨、屯种的人未核实","指毛文龙所说的未核部分"],
    quote:["books","《崇祯长编》· 崇祯元年七月诏答"],
    twoRoles:["books","岛上同一个人 · 两种身份","下田是民，领甲可应役","到哪儿查、如何计饷都要再定"],
    change:["outcome","1629年 · 东江镇主将更换","袁崇焕处死毛文龙","皮岛军民随后继续面对粮饷和去留"],
    leaving:["outcome","1629年以后 · 岛镇内外","明朝撤走部分岛兵和辽民","另有辽民往朝鲜内地谋生"],
    fall:["outcome","1637年 · 皮岛失守","朝鲜向清议降后，与清军合攻皮岛","岛上原有的避难据点失去"],
    dispersed:["outcome","1637年以后 · 辽民再次迁徙","有辽民被搜捕并遣交清朝","史料未为每家每户留下去向"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-liaodong-state":state});
    const drawPath=(d,kind="ink",into=art)=>path(into,d,"tour-ld-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-ld-label");
    const enter=(node,x=0,y=7,duration=780)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function tag(x,y,w,value,accent=false,into=art){
      const g=svg(into,"g",{});
      svg(g,"rect",{x,y,width:w,height:24,rx:3,class:accent?"tour-ld-sand":"tour-ld-paper"});
      label(x+w/2,y+17,value,g);
      return g;
    }
    function wall(x,y,empty,name){
      const g=svg(art,"g",{transform:`translate(${x} ${y})`,"data-castle":name});
      drawPath("M-40 35V10h9V3h10v7h12V3H1v7h12V3h10v7h10v25zM-41 35h76","sand",g);
      drawPath(empty?"M-12 34V20H7v14m-13-12 9 7":"M-12 34V20H7v14","ink",g);
      return g;
    }
    function person(x,y,kind="resident",into=art){
      const pos=svg(into,"g",{transform:`translate(${x} ${y})`});
      const g=svg(pos,"g",{"data-role-figure":kind});
      drawPath("M8 3a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM-4 11H8l7 27h-25zM-3 40l-4 12m13-12 5 12","figure",g);
      if(kind==="farmer")drawPath("M7 24l15 12m-7-23 20 39m-7 1h15","field",g);
      if(kind==="soldier")drawPath("M-3 19h10v14H-3zM11 18h10v15H11z","revision",g);
      return g;
    }
    function boat(x,y){
      const pos=svg(art,"g",{transform:`translate(${x} ${y})`});
      const vessel=svg(pos,"g",{"data-boat-diagram":""});
      drawPath("M-26 34h55L18 45h-29zM2 34V2l19 28H2","sand",vessel);
      return vessel;
    }
    function document(x,y,width,labelText,mark=false){
      const pos=svg(art,"g",{transform:`translate(${x} ${y})`});
      const sheet=svg(pos,"g",{"data-paper":labelText});
      drawPath(`M0 0h${width}v60H0zM8 1v58m9-42h${width-25}m-${width-25} 14h${width-25}m-${width-25} 15h${width-25}`,"paper",sheet);
      if(mark)drawPath("M18 49l7 5 13-10","revision",sheet);
      label(width/2,78,labelText,sheet);
      return sheet;
    }
    function directed(d){
      const line=drawPath(d,"arrow");
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration:1250,easing:"ease-in-out"});
    }

    if(showingQuote){
      drawPath("M16 49q149-6 308 0v84q-159-6-308 0z","paper");
      words(art,170,100,text,"tour-ld-quote");
      enter(art);
      words(panel,17,174,"诏答用两种身份来解释岛上的粮饷问题","tour-ld-caption");
      return;
    }
    switch(state){
      case "loss": case "twoCities":
        wall(73,62,true,"沈阳");
        label(70,123,"沈阳先失");
        directed("M125 86h75l-9-5m9 5-9 5");
        wall(258,62,state==="twoCities","辽阳");
        label(257,123,state==="twoCities"?"辽阳失守":"辽阳 · 下一站");
        break;
      case "gate": case "across": case "withdraw":
        drawPath("M165 42c-17 35 24 53 2 86l18 2c18-35-15-53-2-88z","water");
        wall(78,60,state==="withdraw","辽东镇江");
        label(76,123,"辽东镇江");
        if(state==="across"){
          enter(document(215,46,99,"义州报告"),12,1);
          directed("M121 79h78l-8-4m8 4-8 4");
        } else {
          label(257,106,state==="gate"?"朝鲜义州":"转往海岛");
          if(state==="gate")enter(person(113,58,"resident"),6,8,850);
          else directed("M119 113q7 8 16 15h51l-7-4m7 4-7 4");
        }
        break;
      case "waiting": case "base": case "farm": case "recruit": case "supply": case "burden": {
        drawPath("M12 95q33-12 68-3t66-4q34-8 69 0t112 2v37H12z","water");
        drawPath("M16 86q30-39 71-39t42 41l14 14H16z","land");
        drawPath("M210 100q17-37 44-34 23 7 34 34z","land");
        if(state==="waiting"){
          enter(person(88,50),0,4);
          label(247,122,"来船不多");
        }else if(state==="supply"||state==="burden"){
          const ship=boat(169,59);
          move(ship,[{transform:"translate(-43px,1px)"},{transform:"translate(22px,-2px)"}],{duration:2100,easing:"ease-in-out"});
          tag(17,106,110,state==="supply"?"山东海运粮":"朝鲜也供粮");
          label(261,121,"岛上口粮");
        }else if(state==="farm"){
          const land=drawPath("M221 98l12-15m-7 17 17-18m-6 17 14-14m-4 15 12-13","field");
          enter(land,4,3,900);
          enter(person(80,49,"farmer"),1,5);
          label(257,121,"岛上屯垦");
        }else{
          label(261,121,state==="base"?"椵岛（皮岛）":"东江镇招兵");
          if(state==="recruit")enter(person(83,46,"soldier"),0,6,980);
          else enter(boat(170,60),-19,4,1000);
        }
        break;
      }
      case "suspect":
        document(30,47,118,"禁渡的意见");
        enter(document(183,47,126,"毛文龙奏辩",true),14,0,1050);
        break;
      case "family":
        tag(107,51,126,"渡海辽民");
        directed("M169 76v13h-94v13m94-13h93v13");
        enter(tag(17,103,118,"选壮丁入伍"),0,7,850);
        enter(tag(201,103,121,"载家属经登州",true),0,7,1050);
        break;
      case "pending":
        document(31,47,112,"1622年奏疏");
        directed("M153 77h40l-7-5m7 5-7 5");
        enter(document(209,47,98,"交部门议处",true),12,0,1050);
        break;
      case "muster": case "register": case "elsewhere":
        document(18,47,131,"皮岛 · 黄中色所查",state!=="muster");
        enter(document(184,47,136,state==="muster"?"粮饷要核实":"其他岛、屯种、出哨"),10,0,920);
        break;
      case "twoRoles":
        person(79,56,"farmer");
        directed("M119 81h61l-8-5m8 5-8 5");
        enter(person(243,56,"soldier"),0,7,890);
        label(83,129,"耕作 · 民");
        label(248,129,"应役 · 兵");
        break;
      case "change": case "leaving": case "fall": case "dispersed": {
        const [left,right]={
          change:["1629年","主将被处死"],leaving:["有人离岛","有人往内地"],
          fall:["1637年","皮岛失守"],dispersed:["搜捕辽民","遣交清朝"],
        }[state];
        tag(20,67,132,left);
        directed("M156 79h25l-5-4m5 4-5 4");
        enter(tag(187,67,133,right,true),10,0,870);
        break;
      }
    }
    words(panel,17,153,title,"tour-ld-title");
    words(panel,17,176,detail,"tour-ld-caption");
  }

  window.tourLiaodongRefugeesStage={cards,draw};
})();
