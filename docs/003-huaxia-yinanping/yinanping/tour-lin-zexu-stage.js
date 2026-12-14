(() => {
  "use strict";

  const cards={
    policy:["paper","道光年间 · 禁烟争论","放宽禁令 / 严禁鸦片","湖广总督林则徐主张严禁"],
    commission:["archive","1839年春 · 林则徐到广州","奉道光帝之命办禁烟","与邓廷桢、关天培合办"],
    factories:["paper","广州商馆 · 交涉","停止贸易、封锁商馆","撤走为洋商做事的中国雇员"],
    surrender:["paper","交烟 · 英驻华商务监督义律","组织英商缴交鸦片","实际收缴由清方在河口验收"],
    lighters:["paper","珠江口 · 海上交接","趸船交烟，小船接运","先在龙穴岛一带，后改沙角"],
    pools:["paper","虎门海滩 · 销烟开始","1839年6月3日","两座石池 · 工序示意"],
    brine:["paper","销烟池 · 第一步","烟土投入石池","用盐卤浸泡"],
    lime:["paper","销烟池 · 第二步","加入石灰","将烟土浸化"],
    drain:["paper","销烟池 · 第三步","退潮时开放涵洞","池水经沟槽排出"],
    workers:["paper","奏折里的销烟人员","搬运、投料、看水","逐一姓名未载"],
    memorial:["archive","1839年 · 销烟完竣折","林则徐、邓廷桢、怡良合奏","奏折今藏中国国家博物馆"],
    stone:["archive","销烟遗址 · 一号池","出土的铺地石","今藏中国国家博物馆"],
    ban:["paper","销烟之后 · 广东海防","有人提议连渔船也禁","林则徐上疏反对"],
    fishers:["paper","珠江口 · 粤民以海为生","渔船需要出海","奏疏所说的是沿海生计"],
    war:["paper","1840年 · 英军来华","战事移向广东以北","沿海推进并向清廷交涉"],
    replace:["archive","清廷 · 调换官员","琦善接任","林则徐随后革职"],
    order:["archive","1841年 · 镇海接到遣戍令","赴伊犁效力","1842年才自西安再次启程"],
    manuscript:["archive","1841年 · 京口交书稿","林则徐交《四洲志》等","魏源后来编《海国图志》"],
    breach:["paper","开封 · 黄河决口","另奉命协助堵口","工程收尾后仍须西行"],
    family:["paper","1842年 · 随行赴戍","三子林聪彝","四子林拱枢"],
    eldest:["paper","1842年 · 分别","长子林汝舟","在翰林院任职，未随行"],
    poems:["archive","西安 · 登程示家人","留下两首赴戍诗","写疲惫，也写怎样面对祸福"],
    quote:["archive","林则徐《赴戍登程口占示家人》其二","苟利国家生死以","岂因祸福避趋之"],
    wife:["paper","赴戍诗末 · 写到妻子","郑淑卿","诗中仍是说笑谈故事的口吻"],
    diary:["archive","1842年 · 西行日记","《荷戈纪程》","由西安记到伊犁惠远"],
    irrigation:["paper","伊犁与南疆 · 勘地","量田和看水源","查可垦地与水利"],
    letter:["archive","1845年 · 第六十一号家书","请儿子自己誊写","带着文章去请教先生"],
    recall:["archive","1845年 · 召还","回京候用","后来重新任职"],
    collection:["archive","福州 · 纪念馆藏","新疆所写家书","由林氏后人捐赠"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const slide=(node,x,y,duration=850)=>move(node,[{opacity:.14,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration,easing:"ease-out"});
    const trace=(d,style="arrow",duration=950)=>{
      const stroke=line(d,style);
      stroke.setAttribute("pathLength","1");
      move(stroke,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration,easing:"ease-out"});
    };

    if(["pools","brine","lime","drain"].includes(state)){
      const pool=(x,y,width,height,active)=>{
        box(x,y,width,height,"sand");
        box(x+8,y+7,width-16,height-14,active?"water":"paper");
      };
      pool(21,56,100,75,state!=="pools");
      pool(132,62,46,51,state==="pools");
      label(state==="drain"?48:71,145,"销烟池一");
      label(156,126,"销烟池二","small");
      if(state==="brine"){
        for(const [x,y] of [[35,77],[57,91],[79,73],[86,104]])slide(box(x,y,12,9,"warm"),0,-12,840);
      }else if(state==="lime"){
        trace("M32 113q7-10 16 0t16 0 16 0 16 0m-54-19q7-10 16 0t16 0 16 0","ink");
      }else if(state==="drain"){
        trace("M88 117v22h200m-8-5 8 5-8 5","arrow",1350);
        label(265,132,"朝海一侧","small");
      }
      label(253,75,title,"heading");
      label(253,103,detail);
      return;
    }
    if(state==="quote"){
      slide(box(30,52,280,86,"sand"),0,6);
      label(170,84,title,"heading");
      label(170,113,detail,"heading");
      return;
    }
    if(state==="family"){
      slide(box(27,56,127,65,"sand"),0,7);
      slide(box(187,56,127,65,"sand"),0,7,1050);
      label(90,87,title,"heading");
      label(250,87,detail,"heading");
      label(170,140,"与父亲同从西安出关");
      return;
    }

    if(["lighters","fishers","war"].includes(state)){
      const sail="M20 108h81l-13 15H34zm36 0V66l26 30H56m0-26-17 29h17";
      slide(line(sail,"sand"),-10,4,1160);
      if(state==="lighters")slide(line("M67 130h41l-5 8H74z","warm"),20,0,1160);
      trace("M16 128q10-5 20 0t20 0","arrow");
    }else if(["breach","irrigation"].includes(state)){
      box(22,65,89,70,"sand");
      trace("M61 62v22q-15 7-15 20t16 13v13M62 86h31v23M60 108h18v17","arrow",1150);
      if(state==="breach")line("M29 95h20m18 0h31","ink");
    }else if(state==="stone"){
      slide(line("M26 77l47-14 30 23-47 19-30-14zm30 28v23l47-19V86m-77 5v16l30 21","sand"),0,8);
    }else{
      slide(line("M26 62h81v70H26zm10 0v70m46-62v51","paper"),0,6);
      trace("M48 73v42m10-42v42m10-42v36","seam");
    }
    label(224,82,title,title.length>12?"label":"heading");
    label(224,119,detail,detail.length>15?"small":"label");
  }

  window.tourLinZexuStage={cards,draw};
})();
