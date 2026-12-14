(() => {
  "use strict";

  const cards={
    local:["archive","1895年 · 通州","产棉、纺纱、织布","棉花是原料，织户是棉纱的买主。"],
    raise:["archive","筹股 · 唐闸与上海","筹建要用银钱，招股起初不顺","认股人出钱，厂方给股票作凭。"],
    official:["archive","建厂资本 · 官机","机器折价入股","折作官股的部分，以机器进入工厂。"],
    shares:["archive","建厂资本 · 商股","商民出资，付建厂开工的钱","机器与运转所需的银钱分开记。"],
    passport:["archive","1898年 · 江海关公文","替大生运煤的人办过护照","可放大看原件影像。"],
    launch:["archive","1899年5月23日 · 唐闸","大生纱厂正式开机","从1895年筹办到1899年开工。"],
    clean:["process","唐闸 · 纺纱工序示意","去籽、清花，棉絮送进下一道机器",""],
    carding:["process","唐闸 · 纺纱工序示意","梳开纤维，聚成棉条",""],
    drawing:["process","唐闸 · 纺纱工序示意","几根棉条并到一起，拉得更匀",""],
    roving:["process","唐闸 · 纺纱工序示意","把棉条拉细，再稍微加捻",""],
    spinning:["process","唐闸 · 纺纱工序示意","继续拉细、加捻，卷上纱管",""],
    pack:["process","唐闸 · 纺纱工序示意","卷出的纱整理成捆，等候出厂",""],
    ledger:["archive","《厂约》· 财务岗位","卖纱的钱入账，买棉和工料从账上支","账册把钱从哪里来、到哪里去写下来。"],
    facade:["archive","1915年 · 唐闸旧影","开机十多年后的大生纱厂","可放大看厂房。"],
    startupSchool:["archive","1902年 · 通州师范","张謇拿出积存的薪俸，亲友也出资","1903年开学，先培养小学师资。"],
    shareSchool:["archive","通州师范 · 办学经费","纱厂拨出可分派余利的十四分之一","经费来自多方，纱厂补助有期限。"],
    museum:["archive","1905年 · 濠河边","南通博物苑向公众开放收藏","自然标本、历史文物等进入博物苑。"],
    training:["archive","唐闸 · 纺织教育","从工场的机器走到课堂","纺织教育帮助培养本地技术人员。"],
    taken:["archive","1925年 · 大生各纺织厂","周转困难，债权银行组成银团接管","次年张謇去世。"],
    archives:["memory","今天 · 唐闸与南通市档案馆","厂址还能去，档案还能查","筹股、开车、股东会和后续厂史由档案接起。"],
  };
  const rows={
    local:[["通州乡间","本地棉花"],["唐闸纱厂","机器纺纱"],["织布人家","买纱织布"]],
    raise:[["唐闸","建厂与用工"],["上海公所","银钱、机器和买卖"]],
    official:[["原订购的官机","有一部分分给通州"],["账面处理","机器折价列作官股"]],
    shares:[["认股人","银钱计入商股"],["纱厂","付建厂、开工开支"]],
    launch:[["1895年","开始筹款办厂"],["1899年","唐闸正式开机"]],
    ledger:[["银钱收入","卖纱收款"],["银钱支出","买棉、工料"],["余利","照章分派"]],
    startupSchool:[["张謇薪俸","在大生积存的钱"],["亲友相助","共同筹办通州师范"]],
    museum:[["自然标本","看动植物"],["历史文物","看地方与古迹"]],
    training:[["工场","看纺纱设备"],["课堂","培养纺织人才"]],
    taken:[["支出与借款","扩大生产"],["1925年","债权银团接手"]],
    archives:[["唐闸","大生厂旧址"],["市档案馆","股票、收支、厂务"]],
  };
  const steps=[
    ["clean","清花"],["carding","梳棉"],["drawing","并条"],
    ["roving","粗纱"],["spinning","细纱"],["pack","成包"],
  ];
  const pictures={
    passport:["dasheng-coal-pass-1898.webp","江海关颁发","运煤船主领照","1898年 · 公版影像"],
    facade:["dasheng-mill-1915.webp","唐闸厂房与厂门","照片摄于开工十余年后","1915年 · 公版影像"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}) {
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,kind="note",parent=art)=>words(parent,x,y,value,"tour-dasheng-"+kind);
    const shape=(d,kind="line",parent=art)=>path(parent,d,"tour-dasheng-"+kind);
    const box=(x,y,w,h,kind,parent=art)=>svg(parent,"rect",{x,y,width:w,height:h,rx:3,class:"tour-dasheng-"+kind});
    const enter=(node,index=0)=>move(node,[{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:480,delay:index*145,easing:"ease-out"});
    const feed=(d,kind="fiber",delay=0)=>{
      const line=shape(d,kind);
      line.setAttribute("pathLength","1");
      line.style.strokeDasharray="1 1";
      move(line,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1100,delay,fill:"both",easing:"ease-out"});
    };
    const lint=(x,y,delay)=>{
      const tuft=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const core=shape("M-18 3q-6-9 5-11 1-9 11-7 8-8 14 1 10-1 7 8 10 5 2 13-6 7-15 4-11 4-15-2-7 2-10-6Z","cotton",tuft);
      move(core,[{transform:"translateX(-12px)",opacity:.25},{transform:"translateX(0)",opacity:1}],{duration:1000,delay,fill:"both",easing:"ease-out"});
    };
    const roller=(x,y,r)=>{
      const housing=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const wheel=svg(housing,"g");
      svg(wheel,"circle",{r,class:"tour-dasheng-roller"});
      shape("M-"+r+" 0h"+2*r+"M0 -"+r+"v"+2*r,"line",wheel);
      svg(wheel,"circle",{r:2,class:"tour-dasheng-hub"});
      move(wheel,[{transform:"rotate(0)"},{transform:"rotate(360deg)"}],
        {duration:2000,iterations:2,easing:"linear"});
    };
    const spool=(x,y)=>{
      const core=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const winding=shape("M-9-11h18l-3 3v17l3 3H-9l3-3V-8Zm4 4 10 3-10 3 10 3-10 3 10 3","spool",core);
      move(winding,[{transform:"translateY(0)"},{transform:"translateY(-3px)"},{transform:"translateY(0)"}],
        {duration:650,iterations:4,easing:"ease-in-out"});
    };

    label(17,58,title,"title");
    const index=steps.findIndex(([key])=>key===state);
    if(index>=0){
      const stage=svg(art,"g",{"data-dasheng-step":state});
      // The panel follows the material, so the same cotton takes a progressively finer form.
      if(state==="clean"){
        lint(43,94,0);
        roller(115,94,15);
        feed("M136 93H198","fiber",300);
        lint(224,94,400);
        shape("M91 115q6 8 15 1m14 4 4 3m-22-3 2 4","seed",stage);
        label(253,97,"去籽与杂物","entry");
      }else if(state==="carding"){
        lint(41,95,0);
        box(77,70,113,47,"equipment",stage);
        roller(101,93,12);
        roller(140,93,19);
        roller(171,93,10);
        feed("M185 95q15-4 30 0t31 0h15","fiber",420);
        label(266,99,"棉条","entry");
      }else if(state==="drawing"){
        for(const y of [77,90,103])feed("M22 "+y+" Q73 "+y+" 130 92","fiber",0);
        roller(153,79,11);
        roller(153,105,11);
        feed("M164 92Q208 91 274 92","fiber",520);
        label(279,96,"并条","entry");
      }else if(state==="roving"){
        feed("M24 91H117","fiber");
        roller(128,79,10);
        roller(128,103,10);
        feed("M139 91q12-6 26 0t29 0 29 0","roving",460);
        spool(237,91);
        label(263,96,"粗纱","entry");
      }else if(state==="spinning"){
        feed("M26 88H114","roving");
        roller(126,77,9);
        roller(126,97,9);
        feed("M138 87H208q15 0 15 12h14","yarn",420);
        spool(248,94);
        label(274,97,"细纱","entry");
      }else {
        for(let i=0;i<3;i++)spool(50+i*35,93);
        feed("M138 93H179","yarn",280);
        const bundle=svg(stage,"g");
        box(190,76,67,35,"parcel",bundle);
        shape("M190 93h67m-34-17v35m-10-20 10 3 10-3","line",bundle);
        label(270,98,"一捆纱","entry");
        enter(bundle,2);
      }
      steps.forEach(([,caption],i)=>{
        const x=17+i*51;
        box(x,126,47,22,i===index?"active":"strip");
        label(x+23.5,141,caption,i===index?"step-current":"step");
      });
      return;
    }

    if(pictures[state]){
      const [file,lead,caption,credit]=pictures[state];
      svg(art,"image",{x:18,y:68,width:133,height:77,
        href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet","data-dasheng-image":state});
      label(158,91,lead,"entry");
      label(158,112,caption);
      label(158,135,credit);
      return;
    }

    if(state==="shareSchool"){
      for(let i=0;i<14;i++)box(17+i*22,75,18,24,i===0?"active":"strip");
      label(17,120,"其中一份 → 师范经费","entry");
      label(17,142,detail);
      return;
    }

    const entries=rows[state];
    const width=entries.length===3?96:147;
    entries.forEach(([heading,note],i)=>{
      const x=17+i*(width+10);
      const tile=svg(art,"g");
      box(x,73,width,51,"tile",tile);
      label(x+7,92,heading,"entry",tile);
      label(x+7,112,note,"note",tile);
      enter(tile,i);
    });
    label(17,143,detail);
  }

  window.tourDashengStage={cards,draw};
})();
