(() => {
  "use strict";
  const cards={
    kin:["memory","明末 · 昆山顾家","王氏养大顾炎武","母子关系见顾炎武亲笔所记"],
    adoption:["paper","昆山 · 顾同吉未婚去世","王氏留在顾家照料长辈","同族的顾炎武后来由她抚育"],
    daily:["paper","《先妣王硕人行状》","白天纺线","晚上读书"],
    teaching:["archive","顾炎武回忆十几岁时","王氏讲于谦等人的故事","他后来把这些事记进行状"],
    companion:["memory","《行状》留下的另一个名字","曹氏 · 侍奉王氏","一直相伴到老"],
    loss:["memory","1645年 · 常熟避兵处","听闻两地相继失守","王氏绝食，在避所去世"],
    instruction:["archive","王氏的遗命 · 顾炎武记","不在新朝做官","多年后写信时再次提起"],
    letter:["archive","《与公肃甥书》","顾炎武写给外甥","信里重提母亲的嘱咐"],
    refusal:["archive","清廷征召读书人","顾炎武不接受荐举","他在信中写下自己的理由"],
    stops:["paper","北游多年 · 停留地","山东垦田 · 晋北畜牧","后来定居陕西华阴"],
    stones:["paper","《金石文字记序》","找祠庙与碑刻","到荒草、破墙间辨读"],
    copy:["paper","见到还可辨认的字","亲手抄录碑文","图示为抄录方式"],
    compare:["paper","从石刻到著述","碑文与书中记录互读","辑入《金石文字记》"],
    catalog:["archive","碑刻条目","立碑年月 · 撰写者","资料足时逐项记下"],
    book:["archive","《日知录》卷十三","正始","从魏晋史事谈风俗与责任"],
    distinction:["archive","《日知录》 · 正始","亡国：王朝改换姓氏、国号","亡天下：人间道义崩坏"],
    printing:["archive","1695年 · 遂初堂刻本","潘耒刊《日知录》","三十二卷 · 图书馆仍存版本"],
    later:["archive","梁启超借原意谈近代国事","天下兴亡，匹夫有责","通行概括 · 与《日知录》原句有别"],
    memory:["memory","今日 · 昆山千灯","顾炎武故居一带","可寻访纪念场所"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-gu-yanwu-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const reveal=(node)=>move(node,[{opacity:.12},{opacity:1}],{duration:760,easing:"ease-out"});
    function trace(d){
      const line=ink(d);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:900,easing:"ease-out"});
    }
    function page(x){
      ink(`M${x} 49h43v56h-43zm7 0v56`,"paper");
      trace(`M${x+14} 65h22m-22 10h18m-18 10h22`);
    }
    function stone(x){
      ink(`M${x} 103h48v7h-48zm7 0V60l17-10 17 10v43z`,"sand");
      trace(`M${x+17} 64v24m7-24v23m7-20v19`);
    }
    if(state==="distinction"){
      label(86,67,"亡国","heading");
      label(254,67,"亡天下","heading");
      label(86,99,"朝代更替");
      label(254,99,"道义崩坏");
      reveal(ink("M170 51v57","seam"));
      return;
    }
    if(state==="daily"){
      ink("M35 104l8-49m9 1 12 48m-29-15h29m-26-20h22m-16 6h10m-12 7h14","sand");
      trace("M56 71q19 4 15 23");
      label(212,69,title,"heading");
      label(212,100,detail);
      return;
    }
    if(state==="stops"){
      for(const [x,name,work] of [[62,"山东","垦田"],[169,"晋北","畜牧"],[276,"华阴","定居"]]){
        reveal(svg(layer,"circle",{cx:x,cy:61,r:5,class:"tour-ql-warm"}));
        label(x,83,name);
        label(x,107,work);
      }
      return;
    }
    if(["stones","memory"].includes(state)){
      stone(28);
    }else if(state==="copy" || state==="compare"){
      stone(20);
      page(76);
    }else if(state==="printing"){
      reveal(ink("M22 94h56v12H22zm4-12h56v12H26zm3-12h57v12H29zm3-12h58v12H32z","sand"));
    }else if(state==="letter" || state==="refusal"){
      ink("M29 65h58v35H29zm0 0 29 22 29-22","paper");
      trace("m29 100 20-19m38 19-20-19");
    }else{
      page(32);
    }
    label(222,70,title,title.length>12?"label":"heading");
    label(222,103,detail);
  }

  window.tourGuYanwuStage={cards,draw};
})();
