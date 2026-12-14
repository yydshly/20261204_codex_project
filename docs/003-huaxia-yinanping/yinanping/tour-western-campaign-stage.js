(() => {
  "use strict";

  const cards={
    depot:["archive","肃州 · 西征粮台","这里管收粮、存粮和发粮","以今酒泉标粮台一带，原仓地址未细定。"],
    finance:["archive","军饷 · 清廷拨解与上海议借","协饷和商借怎样接上","借款填眼前开支，协饷还要拨款还本息。"],
    expenses:["archive","左宗棠筹饷折 · 运输开支","运夫的食粮和现银分项列出","还有车驮雇费等开支，未录逐人实领。"],
    handlers:["archive","北路采运 · 据左宗棠奏报","陈瑞芝、萧兆元试办北路","归化设总局，包头设分局。"],
    delay:["archive","出关运粮 · 据奏报","路上会坏车、死牲畜","军中调出骡驼车辆接运哈密存粮。"],
    ration:["archive","哈密转运 · 据左宗棠奏报","这一批粮备四五十天用","口径是刘锦棠所部这批备粮。"],
    relay:["archive","哈密至古城 · 据左宗棠奏报","四起四卸，长路拆成短程","圆点只表示交接次数，未定位每次装卸地点。"],
    winter:["archive","1876年入冬 · 北疆驻军","暂停进军，整顿和筹粮","次年再往天山南面进军。"],
    order:["archive","《清史稿》所载军令","要求部队禁掠、禁杀","军令写下要求，执行情况须看地方材料。"],
    released:["archive","《清史稿》· 达坂城所记","城破后，一批被俘者获释","史书没有逐一留下归途和去处。"],
    households:["archive","1876年 · 据《清史纪事本末》","玛纳斯南城破后，俘虏中有人被杀","《清史稿》所载达坂城放还属另一处战事。"],
    coffin:["archive","《清史纪事本末》· 1880年伊犁交涉","左宗棠携棺到哈密","古牧地、达坂城战事发生在这之前。"],
    treaty:["archive","1881—1882年 · 改约和交收","曾纪泽改订条约，随后交还","清廷接收伊犁主要地区，河谷西部有地仍归俄国。"],
    province:["archive","1884年 · 新疆建省","刘锦棠任首任新疆巡抚","作战、伊犁交收和设省分别发生。"],
    records:["memory","粮台文书与奏折留下的运输记录","车驮、口粮、现银","这些分项记录让运夫的劳作看得见。"],
  };

  const flows={
    depot:["各处收粮","肃州仓储","分头发运"],
    finance:["各省协拨","上海筹借","支款和偿还"],
    handlers:["归化总局","包头分局","巴里坤入仓"],
    delay:["车坏、牲毙","另调车辆","转运存粮"],
    winter:["北麓驻军","整顿、筹粮","次年南下"],
    released:["达坂城失守","史载释放","去向未详"],
    treaty:["1881年改约","1882年交收","继续勘界"],
    province:["设立行省","刘锦棠任巡抚","设置州县"],
    records:["雇车与驮畜","给运夫口粮","支出现银"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,style="label")=>words(diagram,x,y,value,"tour-ql-"+style);
    const drawPath=(d,style="ink")=>path(diagram,d,"tour-ql-"+style);
    const enter=(node,index=0)=>move(node,[{opacity:.16,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:480,delay:index*240,easing:"ease-out"});
    function box(x,width,kind,index=0){
      return enter(svg(diagram,"rect",{x,y:75,width,height:41,rx:4,class:"tour-ql-"+kind}),index);
    }

    label(17,61,title,"title");
    if(state==="relay"){
      drawPath("M37 94H295m0 0-5-4m5 4-5 4","arrow");
      ["第一回","第二回","第三回","第四回"].forEach((name,i)=>{
        const x=54+i*77;
        const group=svg(diagram,"g");
        svg(group,"circle",{cx:x,cy:94,r:5,class:"tour-western-relay-dot"});
        enter(group,i);
        label(x,114,name);
      });
    }else if(state==="expenses"){
      box(17,146,"warm");
      box(175,146,"paper",1);
      label(90,91,"食粮");
      label(90,108,"按章核扣或发给","caption");
      label(248,91,"现银");
      label(248,108,"雇车驮及其余支用","caption");
    }else if(state==="ration"){
      box(17,306,"warm");
      label(170,99,"约 40—50 天 · 供刘锦棠所部");
    }else if(flows[state]){
      flows[state].forEach((word,i)=>{
        const x=17+i*106;
        box(x,92,i===2?"warm":"paper",i);
        label(x+46,99,word);
        if(i<2)drawPath("M"+(x+94)+" 95h9l-4-3m4 3-4 3","arrow");
      });
    }else{
      box(17,306,"paper");
      label(170,100,{
        order:"军令：不许掠夺，也不许残杀",
        households:"两地经历各异 · 战后各家生计少见记录",
        coffin:"肃州 → 哈密 · 1880年",
      }[state]);
    }
    label(17,139,detail,"small");
  }

  window.tourWesternCampaignStage={cards,draw};
})();
