(() => {
  "use strict";
  const cards={
    fronts:["paper","1652年 · 西南的两边","安龙：永历帝暂驻","清军仍据桂林等要地"],
    siege:["paper","1652年 · 桂林城下","孔有德退入城中","李定国部昼夜围城"],
    guilinWon:["paper","1652年 · 桂林易手","清军 → 南明","孔有德自尽"],
    hengzhouEnd:["archive","1652年 · 衡州城下","尼堪追击遇伏身亡","李定国收兵退驻武冈"],
    guilinLost:["paper","1653年 · 桂林再易手","南明 → 清军","留守撤走，清军由梧州方向入城"],
    residents:["memory","《临桂县志》· 桂林城内","清军入城后招集居民","县志记街市渐渐又见行人"],
    notJoined:["archive","1654年 · 新会","李定国等郑军合兵","未能会师 · 清援军到达"],
    split:["archive","1656—1657年 · 云贵","永历帝转驻昆明","孙可望兵败后降清"],
    command:["archive","东南海上 · 领兵的人","张名振旧部交给张煌言","后来与郑成功协同入江"],
    towns:["paper","1659年 · 芜湖以西沿江","张部向州县传送文告","一些州县陆续归附"],
    cutoff:["archive","1659年 · 南京失利","郑军已顺江撤出","芜湖上游的张部失去接应"],
    scattered:["memory","江上退路受阻","张煌言舍舟上岸","随行者一度四散"],
    noHelp:["archive","滇南边地 · 派人求援","车里、暹罗","未能等来援兵"],
    surrender:["memory","1662年 · 猛腊一带","李定国病逝","李嗣兴后来带部众归降"],
    luoLun:["archive","罗纶 · 张煌言派出的使者","到台湾请郑成功发兵","没有借到援军"],
    luDeath:["memory","1662年 · 鲁王在金门去世","张煌言收到死讯","此前仍以鲁王为号召"],
    dismiss:["memory","1664年 · 退居悬岙","遣散旧部","只留下少数随从"],
    companions:["memory","《清史稿》记 · 同在杭州遇害","部曲叶金、王发","侍者汤冠玉"],
    memory:["memory","张煌言身后 · 叶振名","登越王岭遥祭","诗文与书信后来辑为文集"],
  };

  const exchanges={
    guilinWon:["清军据守","南明攻下"],
    guilinLost:["南明留守","清军重占"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-li-dingguo-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const fade=node=>move(node,[{opacity:.12},{opacity:1}],{duration:590,easing:"ease-out"});
    const trace=(d,style="arrow")=>{
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:870,easing:"ease-out"});
    };
    const exchange=exchanges[state];
    if(exchange){
      for(const [index,side] of exchange.entries()){
        const x=24+index*185;
        const color=(state==="guilinWon")===Boolean(index)?"warm":"land";
        const box=svg(layer,"rect",{x,y:56,width:107,height:27,rx:4,class:"tour-ql-"+color});
        if(index)fade(box);
        label(x+53,74,side);
      }
      trace("M139 70h62m-8-6 8 6-8 6");
      label(169,105,detail);
      return;
    }
    if(state==="cutoff"||state==="notJoined"){
      for(const x of [39,87])svg(layer,"circle",{cx:x,cy:91,r:5,class:"tour-ql-sand"});
      ink("M46 91h10m16 0h9","arrow");
      fade(ink("m61 85 8 12m0-12-8 12","seam"));
    }else if(state==="siege"){
      fade(ink("M23 114V77h17v10h30V77h17v37zM47 114V96h17v18","sand"));
      trace("M16 117h80","ink");
    }else if(state==="dismiss"||state==="scattered"){
      for(const [index,[x,y]] of [[32,81],[66,77],[46,106],[86,105]].entries()){
        const token=svg(layer,"circle",{cx:x,cy:y,r:4,class:"tour-ql-sand"});
        move(token,[{opacity:1,transform:"translate("+(56-x)+"px,"+(90-y)+"px)"},{opacity:index===0?.85:.32,transform:"none"}],
          {duration:860,easing:"ease-out"});
      }
    }else if(state==="memory"){
      ink("M31 116h57v8H31zm8 0V66l12-8h15l12 8v50z","sand");
      trace("M51 74v25m8-25v25m9-25v25","ink");
    }else{
      ink("M29 58h47l12 12v47H29zm47 0v12h12","paper");
      trace("M38 77h31m-31 9h39m-39 9h30m-30 9h35","ink");
    }
    label(215,78,title,title.length>12?"label":"heading");
    label(215,107,detail);
  }
  window.tourLiDingguoStage={cards,draw};
})();
