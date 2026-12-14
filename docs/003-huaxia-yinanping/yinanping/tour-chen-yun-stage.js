(() => {
  "use strict";

  const cards={
    memoir:["archive","沈复 · 《浮生六记》","多年后写下的家事","本篇生活细节多据他的回忆"],
    household:["paper","陈芸早年 · 《闺房记乐》","母亲金氏、弟弟陈克昌","父亲早逝后，一家三口相依"],
    needle:["paper","《闺房记乐》所记营生","陈芸做针线","手艺换来的收入用于一家生活"],
    school:["paper","《闺房记乐》所记家用","陈克昌 · 拜师读书","给老师的钱由姐姐供给"],
    recognize:["archive","陈芸识字 · 《闺房记乐》","旧书中的《琵琶行》","对着记熟的诗逐字认"],
    wedding:["archive","沈复记两人成婚","1780年 · 农历正月二十二","《闺房记乐》所记日期"],
    pavilion:["paper","沈复笔下的临水居处","沧浪亭附近 · 爱莲居一带","今天可定位园林，旧屋确址未详"],
    mend:["archive","陈芸修补书画 · 《闺房记乐》","《继简残编》","残书重新分类装订"],
    rentedRoom:["paper","苏州 · 另租屋避暑","老妇让出卧室","隔壁另有一对灌园的老人"],
    fish:["paper","隔壁灌园的老夫妻","池鱼、园蔬送来","给新邻居的东西"],
    refuse:["paper","隔壁老夫妻 · 往来","沈复想付钱，被婉拒","陈芸换一种方式回礼"],
    shoes:["paper","陈芸做鞋相赠","老夫妻接受了鞋","沈复没有记下两人的名字"],
    rod:["paper","隔壁老人 · 再来照应","老人又做了一根钓竿","书中写和陈芸在柳阴钓鱼"],
    garden:["paper","陈芸说起以后的日子","种菜、画画、做刺绣","留在回忆里的置园设想"],
    lu:["paper","朋友鲁半舫 · 借住","萧爽楼","沈复说曾带陈芸借住"],
    store:["paper","《坎坷记愁》所记生计","三天画钱不敷一天开销","沈复对书画铺的回顾"],
    sutra:["archive","周春煦托人刺绣","陈芸病中接绣《心经》","沈复记她想挣些工钱"],
    tenDays:["archive","《坎坷记愁》所记绣工","十天绣完","沈复记她此后腰酸头晕更重"],
    debt:["paper","《坎坷记愁》所记债务","沈复担保，借钱的人离开","债主后来找到沈复"],
    promise:["paper","夏氏 · 无锡华夫人","两人儿时曾一起刺绣","说过生病时相互照应"],
    lamp:["memory","同一位老妇 · 两次出场","先腾出卧室，后陪送提灯","她是房东，姓名未见记载"],
    boatHelp:["paper","苏州 · 赶到船边","老妇提灯，沈复背陈芸","华家的船工也来接应"],
    children:["paper","沈复记下的一别","青君与逢森留在苏州","离船前各有安排，没能同行"],
    porridge:["archive","《坎坷记愁》· 沈复记陈芸的话","昔一粥而聚","今一粥而散"],
    welcome:["paper","无锡东高山 · 华家","夏氏带两个女孩来扶她","左邻右舍也来问候"],
    lanterns:["paper","华家养病 · 《坎坷记愁》","到元宵，已经能起身","在打麦场上看龙灯"],
    letter:["archive","陈芸来信 · 《坎坷记愁》","病好些了，想去扬州","信的内容来自沈复转录"],
    ashuang:["paper","华夫人 · 临别另作安排","让阿双跟去做饭","还约好将来做邻居"],
    lostWork:["paper","扬州 · 当地公所裁人","沈复又失差事","两人安顿下来的时间很短"],
    lastWords:["memory","《坎坷记愁》· 沈复追忆","可以先就近安葬","她还惦记孩子"],
    death:["memory","沈复所记的扬州病别","1803年 · 农历三月三十","近旁的谈话由沈复追记"],
    funeral:["paper","胡省堂 · 出钱帮忙","沈复卖掉屋里的东西","两人先办成殓"],
    burial:["memory","扬州西门外 · 暂葬","书中称金桂山、郝家宝塔","旧名可读，墓址未核定"],
    finder:["archive","杨引传序 · 得书经过","苏州旧书摊得残本","六记已缺两记"],
    afterword:["archive","王韬所作跋","读过杨引传所得的稿子","用自己的文字记下传本来路"],
    press:["archive","1878年 · 上海申报馆","《浮生六记》四卷","收入《独悟庵丛钞》排印"],
    missing:["archive","版本说明 · 后出“足本”","初刊所据只有四记","后两记的来源有争议"],
    english:["archive","后来读者 · 英译本","林语堂译","Six Chapters of a Floating Life"],
    evidence:["paper","两种证据","往事 · 沈复回忆","初刊 · 可查实物"],
  };

  const relations={
    fish:[["灌园邻居","池鱼和园蔬"],["陈芸夫妇","收到食物"],"送来"],
    refuse:[["沈复","想付钱答谢"],["灌园邻居","辞谢不收"],"推回"],
    shoes:[["陈芸","亲手做鞋"],["灌园邻居","收下回礼"],"送去"],
    rod:[["邻家老人","制一根钓竿"],["陈芸","在柳阴钓鱼"],"递来"],
    lamp:[["避暑时","老妇让出卧室"],["临行时","老妇提灯陪送"],"再相帮"],
    promise:[["小时候","两人一起做针线"],["后来病中","华夫人派船来接"],"守约"],
    evidence:[["沈复回忆","针线、鞋、粥"],["1878年初刊","实物可核"],"对读"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    function reveal(node,duration=750,x=0,y=0){
      move(node,[{opacity:.14,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"translate(0,0)"}],
        {duration,easing:"ease-out"});
    }
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:1100,easing:"ease-out"});
    }
    function page(x,y){
      reveal(box(x,y,52,66,"sand"),760,0,4);
      trace(`M${x+8} ${y}v66m8-53h26m-26 10h26m-26 10h19m-19 10h23`,"seam");
    }
    if(relations[state]){
      const [sender,receiver,verb]=relations[state];
      reveal(box(12,54,130,60,"sand"),675,-8);
      reveal(box(198,54,130,60,"water"),1000,8);
      label(77,76,sender[0],"heading");
      label(263,76,receiver[0],"heading");
      label(77,99,sender[1]);
      label(263,99,receiver[1]);
      trace(state==="refuse"?"M192 84h-44m7-5-7 5 7 5":"M148 84h44m-7-5 7 5-7 5","arrow");
      label(170,106,verb);
      if(state==="shoes"){
        const shoe=ink("M146 128q11 1 17-10l6 5 18 3 7 7-48 1z","warm");
        reveal(shoe,1060,-20,-4);
      }else if(state==="fish"){
        reveal(ink("M148 128q13-13 28 0l12-6v13l-12-6q-15 10-28-1z","water"),1000,-18);
      }else if(state==="rod"){
        trace("M151 141q16-19 34-23v17","arrow");
      }
      return;
    }
    if(state==="porridge"){
      reveal(box(20,53,300,79,"sand"));
      label(87,86,title,"heading");
      label(251,86,detail,"heading");
      trace("M151 103q6 13 19 13t19-13h-38zm12-4q-5-6 0-11m10 11q-4-6 1-11","seam");
      return;
    }
    if(state==="english"){
      reveal(box(22,55,296,70,"paper"));
      label(170,81,title,"heading");
      label(170,108,detail);
      return;
    }

    if(["needle","sutra","tenDays","mend"].includes(state)){
      const cloth=box(19,57,95,73,"sand");
      reveal(cloth,640,-5,0);
      trace("M27 116q7 8 14 0t14 0t14 0t14 0t14 0","arrow");
      trace("m57 108 37-40m-9 2 9-2-1 8","ink");
      if(state==="mend")page(33,62);
    }else if(["rentedRoom","lu","pavilion","garden"].includes(state)){
      ink("M20 90l47-28 47 28zm10 0h74v37H30zm27 12h17v25H57z","sand");
      if(state==="pavilion")trace("M20 132q15-4 30 0t30 0t30 0","arrow");
      if(state==="garden")trace("M37 117h16m-15-10h13m29 10h17m-16-10h15","seam");
    }else if(state==="boatHelp"||state==="welcome"){
      const boat=ink("M20 103h91l-19 17H37zm30 0V63l38 27H50","sand");
      reveal(boat,1080,-11,2);
      trace("M19 129q12-6 25 0t25 0t25 0","arrow");
    }else if(state==="lanterns"||state==="death"){
      ink("M45 74h42v40H45zM55 65h22m-24 51h26m-13 0v8","sand");
      trace("M55 105q-9-12 8-19 1-4 5-8 11 19 1 27","arrow");
    }else if(["burial","funeral","lastWords"].includes(state)){
      ink("M26 125h80v-7H26zm13-7V66l27-10 27 10v52z","sand");
      trace("M59 72v36m9-40v40m9-36v36","seam");
    }else if(["press","finder","afterword","english","missing"].includes(state)){
      page(23,54);
      page(63,65);
    }else if(state==="letter"){
      reveal(ink("M28 72h80v49H28zm0 0 40 28 40-28","paper"),1120,-9);
      trace("M29 130h78m-6-4 6 4-6 4","arrow");
    }else{
      page(42,58);
    }
    label(228,80,title,title.length>12?"label":"heading");
    label(228,118,detail);
  }

  window.tourChenYunStage={cards,draw};
})();
