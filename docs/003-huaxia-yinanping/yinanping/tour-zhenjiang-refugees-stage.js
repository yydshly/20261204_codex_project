(() => {
  "use strict";

  const cards={
    canal:["paper","京口 · 长江与江南运河交会","南来的漕粮要过长江","水路关系示意"],
    cutoff:["paper","英舰逼近京口","漕粮的北运水路受阻","只示意水路关系"],
    gate:["paper","镇江旧城 · 城破前","清军驻守，居民不得随意出城","八旗是清朝的常设驻防军制"],
    guards:["archive","地方笔记和官府材料对读","查拿中出现误抓和勒索","守城和差役盘查分别看"],
    family:["paper","《京口偾城录》· 想先搬走","两个女儿来问要不要避难","法芝瑞此前仍在家养病"],
    send:["paper","法芝瑞家中 · 从南京来接","长子派来一条船","两个女儿先各自离开"],
    mooring:["paper","法芝瑞在五月十九日听到的事","差役扣船缆和船舵","这段是他所闻"],
    zhang:["paper","河边 · 旁人的船","一位张姓人交钱才开船","书中没有留下全名"],
    toll:["paper","法芝瑞亲历 · 出城闸口","交钱才获放行","闸口没有确址"],
    rejoin:["paper","沿河岸追大船","傍晚赶到大船","法芝瑞卧病初起，坐轿追船"],
    meeting:["paper","金沙 · 船边会面","二女儿赶来见母亲、嫂嫂","法芝瑞和次子也来到船边"],
    departure:["paper","金沙河边 · 船将开","船夫催开船","家人还不知道何时能再见"],
    shore:["paper","金沙河边 · 船开之后","女儿回到岸上","大船继续往前"],
    bridge:["archive","农历五月二十二日 · 书中旧地名","毕家桥","地名见于原文，今天确址未详"],
    kin:["paper","毕家桥 · 遇亲戚何友云","托他奉母去溧阳乡下","地图只示避难水路大方向"],
    flood:["paper","毕家桥往南渡 · 所见水情","水漫四野","只有高低不齐的草露出"],
    bamboo:["paper","靠水居民给船指路","近水居民以竹枝插水中示舟路","《京口偾城录》· 居民未留姓名"],
    night:["paper","天黑才泊船","十几户人家的村落","书中只记孙姓，村址未详"],
    fall:["paper","1842年7月21日 · 城陷","八旗守军仍在入城处和街巷抵抗","围城示意不推演具体战术"],
    families:["paper","英军入城后","居民和驻防兵的家属被困","城内遭劫掠"],
    accounts:["archive","海龄死法 · 不同记载","《清史稿》记全家殉难","法芝瑞另记传闻，明言无实据"],
    reunion:["paper","城破后 · 金沙","法芝瑞又见到二女儿","女儿拉住父亲的衣服哭"],
    treaty:["archive","1842年8月29日 · 江宁","清廷与英国签订《南京条约》","镇江城中的善后仍在继续"],
    rubble:["paper","法芝瑞再回镇江 · 西城","瓦砾满地","尚存的房屋也多被翻掠"],
    return:["paper","战后 · 附近乡村与镇江","避难人家陆续返城","法芝瑞记有患病和老人去世"],
    relief:["paper","镇江城西南 · 战后","有人设局收殓、赈济","据《京口偾城录》"],
    loss:["paper","返城后 · 报官追赃","有差役又向报官人家索钱物","法芝瑞所记的另一重难处"],
    memoir:["archive","法芝瑞 · 亲历记述","《京口偾城录》","城里、出逃路上和战后归来"],
    perspectives:["archive","放在一起看","亲历笔记 · 留下出城人家的事","档案与参战记述 · 对照城陷"],
    bambooMemory:["paper","在笔记里留下的小事","一根竹枝指一段水路","法芝瑞走过后写下"],
    manuscript:["archive","前一年 · 同一座镇江","林则徐交出海外资料","魏源将续编《海国图志》"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    function lift(node,x,y,duration=800){
      move(node,[{opacity:.17,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"translate(0,0)"}],
        {duration,easing:"ease-out"});
    }
    function trace(d,style="arrow",duration=1200){
      const node=line(d,style);
      node.setAttribute("pathLength","1");
      move(node,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration,easing:"ease-out"});
    }
    const boat="M20 99h78l-11 15H35zm18 0 17-19h22l10 19z";

    if(["canal","cutoff"].includes(state)){
      box(22,66,296,33,"water");
      line("M143 91h34v49h-34z","water");
      trace("M160 143V64m-7 8 7-8 7 8","arrow");
      label(271,88,"长江");
      label(109,129,"江南运河","small");
      label(236,125,"镇江 · 南岸","heading");
      if(state==="cutoff"){
        lift(line("M148 96l23 17m0-17-23 17","warning"),0,-5,700);
        label(58,87,"北运受阻");
      }else label(69,88,"北 ↑ 出江");
      return;
    }

    if(["flood","bamboo","night","bambooMemory"].includes(state)){
      const night=state==="night";
      box(17,48,306,102,night?"dusk":"water");
      for(const y of [84,109,131])line(`M24 ${y}q18 -7 36 0t36 0t36 0t36 0t36 0t36 0t36 0`,"seam");
      if(state==="bamboo"||state==="bambooMemory"){
        for(const [i,[x,y]] of [[64,125],[111,99],[159,88],[209,73]].entries()){
          lift(line(`M${x} ${y}v-18m0 5 7-5m-7 8-6-4`,"bamboo"),0,-7,700+i*180);
        }
        trace("M38 132q49-20 83-26t118-29","arrow",1650);
        lift(line(boat,"sand"),-18,10,1350);
        label(239,123,"竹枝让船夫认出走向","label");
      }else if(night){
        lift(line("M250 88l21-14 21 14zm6 1h29v25h-29zm11 10h7v15h-7z","warm"),0,-7,1080);
        lift(line(boat,"sand"),12,0,1200);
        label(171,128,"孙姓村落 · 位置未详","nighttext");
      }else{
        line("M38 133v-13m0 7-8-8m8 4 7-8m59 22v-13m0 6-6-7m6 3 8-8","bamboo");
        lift(line(boat,"sand"),-12,2,1150);
        label(229,120,"地面已淹，露出的是草尖");
      }
      return;
    }

    if(["gate","guards","toll","fall","rubble"].includes(state)){
      const intact=state!=="rubble";
      const wall=intact ? "M18 91h18v-8h11v8h13v-8h11v8h13v-8h11v8h17v41H18zM53 132v-21q11-17 23 0v21" :
        "M18 132l17-13 14 4 11-10 8 11 19-9 12 6 15 11zM45 122V77h9v44m25 0V88h14v30";
      lift(line(wall,"sand"),0,6,680);
      if(["gate","guards","toll"].includes(state))line("M56 113l16 16m0-16-16 16","warning");
      if(state==="fall")trace("M89 108l-30 25m8-1-8 1 1-8","warning");
    }else if(["mooring","zhang","rejoin","meeting","departure","shore","send"].includes(state)){
      const outward=state==="rejoin"||state==="departure"||state==="shore";
      lift(line(boat,"sand"),outward?-16:0,3,1290);
      trace("M20 127q13-5 26 0t26 0t26 0");
      if(state==="mooring")line("M74 107q9 14 29 0v-15","warning");
    }else if(state==="relief"){
      lift(line("M20 87l46-24 47 24zm11 1h73v39H31zm24 13h20v26H55z","sand"),0,6);
    }else{
      lift(line("M26 61h86v73H26zm11 0v73m15-59h42m-42 13h37m-37 14h34","paper"),0,6);
    }
    label(227,81,title,title.length>12?"label":"heading");
    label(227,116,detail,detail.length>15?"small":"label");
  }

  window.tourZhenjiangRefugeesStage={cards,draw};
})();
