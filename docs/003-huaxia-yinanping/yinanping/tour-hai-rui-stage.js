(() => {
  "use strict";

  const cards={
    document:["folio","嘉靖末年 · 北京","《治安疏》","奏疏是官员写给皇帝的文书"],
    home:["life","海南 · 琼山","海瑞的故里","今海口市琼山区府城一带"],
    teach:["life","福建 · 南平","海瑞在县学教书","县学教谕是负责地方学校教学的官"],
    county:["life","浙江 · 淳安","海瑞曾任淳安知县","旧县城在今天的千岛湖水下"],
    relay:["life","《明史》所记 · 淳安任内","总督的儿子为难驿吏","驿吏是驿站当差的人"],
    report:["life","《明史》所记 · 淳安任内","钱入官库，海瑞报告胡宗宪","记载没有说驿吏后来怎样"],
    ritual:["court","嘉靖末年 · 西苑","嘉靖帝设坛祈祷，求长生","西苑在宫城的西边"],
    praise:["court","嘉靖末年 · 朝廷","报祥瑞，写贺表","各地官员报上所谓的吉兆"],
    risk:["court","《明史》· 上疏之前","杨最、杨爵先前因直言获罪","海瑞知道直言可能招来重罚"],
    coffin:["life","黄锦的说法 · 见《明史》","海瑞事先买了棺材","他料到触怒皇帝可能会死"],
    farewell:["life","黄锦的说法 · 见《明史》","与家人道别，留在京师","海瑞准备在朝中等候问罪"],
    submit:["folio","嘉靖末年 · 户部主事上疏","奏疏递到朝廷","一份写给皇帝的进言"],
    example:["reading","《治安疏》· 第一段讲解","借贾谊的例子劝嘉靖","汉文帝在位的时候，也有人直陈忧患"],
    spending:["reading","《治安疏》· 第二段讲解","求长生、兴土木，耗的是民力","海瑞把宫中的开支和民间负担放在一起"],
    households:["reading","《治安疏》· 第二段讲解","赋役、水旱和贪吏落到百姓身上","赋役就是要交的税和要出的差"],
    silence:["reading","《治安疏》· 第三段讲解","官员逢迎，朝廷听不到实情","这是海瑞在奏疏里提出的批评"],
    request:["reading","《治安疏》· 第三段讲解","请嘉靖回朝听政，整顿赋役","让大臣直说利弊，减少冗费"],
    quote:["reading","《治安疏》· 篇末原声"],
    discard:["reaction","《明史》· 嘉靖初读","嘉靖大怒，把奏疏掷在地上","他催身边的人去抓海瑞"],
    testimony:["reaction","《明史》· 内侍黄锦","黄锦说海瑞会留在京城等候问罪","备棺一事由本传借黄锦转述"],
    reread:["reaction","《明史》· 嘉靖再读","嘉靖又拿起奏疏，一再读","先前催人追捕的，是同一个人"],
    held:["reaction","《明史》· 奏疏留中","奏疏暂留宫里","留中指留在皇帝手中，未交外廷办理"],
    response:["reaction","《明史》· 嘉靖的回应","承认疏中有理，也说自己久病","此后仍把海瑞关进诏狱"],
    order:["case","《明史》· 皇帝下令","海瑞入诏狱，查问有无主使","牢狱按京师区域标在地图上"],
    prison:["case","京师 · 奉皇命审问","海瑞在诏狱候审","其后移交刑部"],
    sentence:["case","刑部 · 拟定罪名","刑部拟了死罪","案卷要送到皇帝手里"],
    pending:["case","御前 · 处置未下","嘉靖未发下执行命令","海瑞仍被关在狱中"],
    plea:["case","户部司务 · 何以尚","何以尚另上一份奏疏，请放海瑞","他也因此被打、关押和审问"],
    two:["case","《明史》· 京师诏狱","海瑞、何以尚先后入狱","一个进言，一个请求把他放出来"],
    meal:["release","《明史》所记 · 狱中","管狱的官员送来酒菜","海瑞起初以为将要行刑"],
    news:["release","《明史》所记 · 狱中","海瑞听到嘉靖去世的消息","本传说他听后大哭"],
    succession:["release","1566—1567年之交 · 京师","明穆宗继位，年号隆庆","皇位更替改变了狱中两人的处境"],
    release:["release","隆庆初年 · 京师","海瑞和何以尚获释","海瑞先恢复原有官职"],
    rivers:["memory","隆庆三年 · 应天","请求疏通吴淞江、白茆河","借旧有河道把积水引出去"],
    fields:["memory","《明史》· 应天施政","下令退还大户兼并的田地","有人获还土地，也有人借机诬告"],
    belongings:["memory","1587年 · 南京","粗布帷帐和破旧竹箱","王用汲见此情形，凑钱为海瑞敛葬"],
    market:["memory","《明史》所记 · 南京","百姓停市送丧","这是本传记录下来的送别"],
    farewellRiver:["memory","《明史》所记 · 南京","灵柩从江上走，白衣送行者夹岸","画面只示意江岸送别"],
    tomb:["memory","今日寻迹 · 海口龙华","海瑞墓与海瑞文化公园","海口琼山府城是他的故里"],
    survives:["folio","《治安疏》· 传本","奏疏的文字留了下来","此处用网页字排版，文献原文可点出处"],
  };

  const reading={
    example:{rows:["先提汉文帝与贾谊","请皇帝听逆耳的话","说到眼下百姓的处境"],active:0},
    spending:{rows:["西苑修道","兴作宫室","民间承担开支"],active:1},
    households:{rows:["赋税与差役加重","再遇水旱","贪吏加重负担"],active:2},
    silence:{rows:["大臣说好话","小官怕获罪","朝廷听不到实情"],active:2},
    request:{rows:["恢复日常听政","让群臣讲利弊","节省费用，整顿赋役"],active:2},
  };
  const flows={
    relay:["总督之子","驿站","受罚差役"],
    teach:["琼山中举","赴福建南平","任县学教谕"],
    report:["海瑞问明","钱入官库","报告总督"],
    praise:["地方报祥瑞","礼官写贺表","递到朝廷"],
    risk:["杨最、杨爵","先前直言","受到追究"],
    farewell:["与妻儿道别","把奏疏递出","留在京师"],
    submit:["户部主事","一份奏疏","嘉靖御前"],
    testimony:["黄锦","讲备棺之事","海瑞不会逃"],
    held:["御前重读","奏疏留中","暂未发出"],
    response:["认为话有理","自言久病","仍下令逮问"],
    order:["嘉靖下令","海瑞入狱","查有无主使"],
    sentence:["诏狱审问","刑部拟死","送请皇帝"],
    pending:["刑部拟死","留在宫中","未下执行令"],
    plea:["何以尚上疏","请求放海瑞","何以尚被关押"],
    succession:["嘉靖去世","穆宗继位","年号隆庆"],
    fields:["大户兼并","核查退田","执行有争议"],
    market:["店铺停业","居民送行","灵柩到江上"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,kind="ink",into=art)=>path(into,d,"tour-hr-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-hr-label");
    const appear=(node,x=0,y=7,duration=780)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function page(into=art){
      ink("M-22-19h40l5 6v36h-45zM18-19v7h5","sheet",into);
      ink("M-15-6h29m-29 7h27m-27 7h29m-29 7h17","rule",into);
    }
    function portrait(x,y,style="official"){
      const g=svg(art,"g",{transform:`translate(${x} ${y})`,"data-hai-person":style});
      ink("M-9-14q-2-8 3-12h12q5 4 3 12zM-15-14h30","ink",g);
      svg(g,"circle",{cx:0,cy:-9,r:5,class:"tour-hr-ink"});
      ink("M-14 14l4-16H10l4 16z",style==="prisoner"?"dim":"robe",g);
      return g;
    }
    function gate(x,y,closed){
      const g=svg(art,"g",{transform:`translate(${x} ${y})`,"data-gate":closed?"closed":"open"});
      ink("M-31-9L0-23l31 14zM-23-9v38m46-38v38m-53 0h60","wood",g);
      ink(closed?"M-19-8h38v35h-38zM-9-7v33M0-7v33M9-7v33":"M-19-8l13 4v27l-13 4zm38 0L6-4v27l13 4z","ink",g);
      return g;
    }

    const chain=flows[state];
    if(reading[state]){
      const {rows,active}=reading[state];
      rows.forEach((line,i)=>{
        const row=svg(art,"g",{"data-memorial-section":i+1,"data-current":i===active});
        const y=44+i*26;
        svg(row,"rect",{x:19,y,width:302,height:23,rx:3,class:"tour-hr-line"});
        words(row,32,y+16,["一","二","三"][i],"tour-hr-number");
        words(row,58,y+16,line,"tour-hr-scroll-text");
        if(i===active)appear(row,8,0,630);
      });
    } else if(showingQuote){
      ink("M17 47q150-10 306 0v78q-158-9-306 0z","sheet");
      const boundary=text.indexOf("，")+1;
      words(art,170,80,text.slice(0,boundary),"tour-hr-quotation");
      words(art,170,109,text.slice(boundary),"tour-hr-quotation");
      appear(art,0,5,860);
      words(panel,17,166,"《治安疏》传本","tour-hr-caption");
      return;
    } else if(chain){
      chain.forEach((name,i)=>{
        const x=16+i*107;
        const g=svg(art,"g",{"data-document-step":i});
        svg(g,"rect",{x,y:53,width:94,height:39,rx:3,class:i===2?"tour-hr-outcome":"tour-hr-sheet"});
        label(x+47,77,name,g);
        if(i<2){
          const link=svg(art,"g",{"data-document-link":i});
          ink(`M${x+96} 72h9l-4-4m4 4-4 4`,"direction",link);
          appear(link,-5,0,530+i*260);
        }
        if(i===2)appear(g,5,0,920);
      });
      if(state==="submit" || state==="held" || state==="plea"){
        const at=svg(art,"g",{transform:"translate(142 111)"});
        const doc=svg(at,"g",{transform:"scale(.49)"});
        page(doc);
        appear(at,-62,0,1100);
      }
    } else if(["document","discard","reread","survives"].includes(state)){
      const anchor=svg(art,"g",{transform:"translate(171 85)"});
      const doc=svg(anchor,"g",{"data-memorial-paper":state});
      page(doc);
      ink("M85 113h170m-155 0v12m140-12v12","wood");
      if(state==="discard")move(doc,[{transform:"none"},{transform:"translate(13px,26px) rotate(-16deg)"}],
        {duration:850,easing:"ease-in"});
      else appear(doc,-4,state==="reread"?22:6,820);
    } else if(state==="coffin"){
      const casket=svg(art,"g",{"data-hai-object":"coffin"});
      ink("M75 94l23-28 35-3 131 14 6 23-147 15z","wood",casket);
      ink("M75 94l48 6 142-22m-142 22v15m-27-47 33 13 108 1","ink",casket);
      appear(casket,-14,8);
    } else if(state==="prison" || state==="two" || state==="release"){
      const released=state==="release";
      gate(170,75,!released);
      const people=svg(art,"g",{"data-release":String(released)});
      [portrait(state==="prison"?170:133,94,released?"official":"prisoner"),
        ...(state==="prison"?[]:[portrait(205,94,released?"official":"prisoner")])].forEach(g=>people.append(g));
      if(released)appear(people,0,-14,1180);
      if(state!=="prison"){
        label(130,126,"海瑞");
        label(208,126,"何以尚");
      }
    } else if(state==="meal" || state==="news"){
      ink("M56 105h229m-218 0v15m207-15v15","wood");
      ink("M128 83h29q-3 14-14 14t-15-14zM176 90h28q-4 10-14 10t-14-10z","sheet");
      portrait(231,85,"prisoner");
      if(state==="news"){
        const note=svg(art,"g",{"data-hai-object":"news"});
        words(note,81,65,"嘉靖去世","tour-hr-number");
        appear(note,-14,0);
      }
    } else if(state==="ritual" || state==="tomb"){
      const g=svg(art,"g",{"data-hai-object":state});
      if(state==="tomb")ink("M54 114h228M91 102q29-37 68 0zM185 106V58q0-13 22-13t22 13v48zm-11 0h65v9h-65z","wood",g);
      else{
        ink("M57 78l113-30 113 30zM79 78v35h182V78m-147 0v34m112-34v34M128 114h84","wood",g);
        ink("M162 93q17-10 4-20m11 17q15-9 5-17","rule",g);
      }
      appear(g);
    } else if(state==="belongings"){
      ink("M64 60h84v51l-20-13-24 13-40-13zM72 65v33m18-33v36m27-36v35M188 76h72v36h-72zM184 73h81v8h-81zM193 86l59 22m-59-9 53-16m-51 21h58","wood");
      label(107,129,"葛布帷帐");
      label(225,129,"旧竹箱");
    } else if(state==="farewellRiver" || state==="rivers"){
      ink("M16 83Q95 119 169 87t155-3v32Q246 101 169 117T16 114z","water");
      if(state==="farewellRiver"){
        portrait(65,73,"prisoner");portrait(109,78,"prisoner");portrait(267,69,"prisoner");
        const boat=svg(art,"g",{});
        ink("M150 94h57l-10 11h-37zm15 0v-13h26v13z","wood",boat);
        appear(boat,-22,5,1300);
      }else{
        label(75,75,"吴淞江");
        label(267,72,"白茆河");
        const flow=svg(art,"g",{});
        ink("M115 107q50-8 91-19l-10-3m10 3-6 7","direction",flow);
        appear(flow,-20,0,1050);
      }
    } else {
      ink("M25 112q35-8 80 0t85-2 129 1M67 96l33-23 34 23zM74 96v13m52-13v13","wood");
      portrait(197,83,"official");
      label(243,120,state==="home"?"琼山府城":"淳安县衙");
    }
    words(panel,17,151,title,"tour-hr-title");
    words(panel,17,174,detail,"tour-hr-caption");
  }

  window.tourHaiRuiStage={cards,draw};
})();
