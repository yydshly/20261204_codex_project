(() => {
  const cards={
    abing:["paper","上一回 · 无锡","阿炳留下六首录音","视线从无锡往太平洋另一边移","reel"],
    held:["paper","1950年 · 洛杉矶地区","行李被扣，一度拘押","这一阶段是短期拘押","case"],
    restricted:["paper","获释以后 · 加州","可以工作，仍不能离境","报到记录见钱学森图书馆","restriction"],
    "book-en":["paper","1954年 · 美国出版","《工程控制论》英文版","钱学森在加州继续研究","book"],
    "book-wait":["paper","钱学森在信中说","等的时候继续做学问","有机会就把学问带回去","book"],
    write:["paper","1955年6月15日 · 加州","备好一封求援信","写信地点以加州地区标示","page"],
    addressee:["paper","收信人 · 陈叔通","钱学森父亲的世交","时任全国人大常委会副委员长","envelope"],
    "letter-quote":["paper","1955年6月15日 · 致陈叔通信",undefined,undefined,"quote"],
    others:["paper","信里提到的人","郭永怀一家也想回国","原信写了其他人的处境","envelope"],
    envelope:["paper","蒋英写给妹妹蒋华","家书里夹了一封求援信","蒋华在比利时","nested"],
    permit:["paper","1955年8月4日 · 档案落款","准许离境","美国司法部移民归化局发出","permit"],
    talks:["paper","1955年8月8日 · 日内瓦会谈电报","求援信用于交涉","王炳南援引6月15日的信","table"],
    arrived:["paper","1955年10月8日 · 罗湖","一家人当天过境","9月17日登船，10月8日抵港","ticket"],
    institute:["paper","1956年 · 北京","组建中国科学院力学所","钱学森任首任所长","teams"],
    "book-cn":["paper","1958年 · 科学出版社","《工程控制论》中译本","戴汝为、何善堉翻译","book"],
    editions:["paper","两版书 · 版本对照","英文初版 / 中文译本","英文初版曾在钱学森图书馆展出","editions"],
    "archive-letter":["paper","中国国家博物馆 · 北京","留存1955年的求援信","原件图片见馆藏出处","page"],
    "archive-ship":["paper","钱学森图书馆 · 上海","留存离境通知和船票","两件文物可从馆藏页查阅","ticket"],
    next:["paper","下一篇 · 江西吉安东固","留在村里的一个墓址","有一家人把它记了几代","next"],
  };

  function draw({panel,state,title,detail,text,svg,move}){
    const ink="#274138", jade="#56766c", blue="#4a7784", rust="#974e34",
      sand="#ead6aa", white="#fff6df", lineColor="#9b8155";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const shape=(target,d,stroke=ink,fill="none",width=1.6)=>svg(target,"path",{
      d,fill,stroke,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const path=(d,stroke,fill,w)=>shape(g,d,stroke,fill,w);
    const rect=(target,x,y,width,height,fill=white,stroke=lineColor,rx=2)=>
      svg(target,"rect",{x,y,width,height,fill,stroke,rx});
    const circle=(x,y,r,fill=white,stroke=ink)=>svg(g,"circle",{cx:x,cy:y,r,fill,stroke});
    function label(x,y,value,kind="detail"){
      const node=svg(g,"text",{x,y,class:"tour-qian-"+kind});
      node.textContent=value;
      return node;
    }
    const appear=(item,delay=0)=>move(item,[{opacity:0},{opacity:1}],{delay,duration:390,fill:"both"});
    const slide=(item,x,y,delay=0)=>move(item,[{opacity:0,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration:700,easing:"ease-out",delay,fill:"both"});
    function page(x,y,w,h,fill=white){
      const group=svg(g,"g",{});
      rect(group,x,y,w,h,fill);
      for(let i=0;i<5;i++){
        const left=x+8,at=y+13+i*8;
        shape(group,`M${left} ${at}h${w-17-i%3*4}`,lineColor,"none",1.05);
      }
      return group;
    }
    function envelope(x,y,w,h){
      const group=svg(g,"g",{});
      rect(group,x,y,w,h,sand,lineColor);
      shape(group,`M${x} ${y}l${w*.5} ${h*.58} ${w*.5}-${h*.58}`,lineColor);
      return group;
    }
    function book(x,y,w,h,fill){
      const group=svg(g,"g",{});
      rect(group,x+4,y+4,w,h,white,lineColor,2);
      rect(group,x,y,w,h,fill,ink,2);
      rect(group,x+10,y+12,w-20,h*.36,white,lineColor,1);
      const left=x+14,top=y+19;
      shape(group,`M${left} ${top}h${w-28}m-${w-28} 6h${w-31}`,ink,"none",1.2);
      return group;
    }
    const bookWidth=61;
    switch(state){
      case "letter-quote": {
        rect(g,20,47,300,106,white,lineColor);
        path("M34 59v76m272-76v76",lineColor,"none",1);
        const phrase=text || "";
        const cut=phrase.lastIndexOf("，")+1 || 9;
        [phrase.slice(0,cut),phrase.slice(cut)].filter(Boolean).forEach((line,i)=>
          appear(label(170,79+i*27,line,"quote"),i*180));
        label(170,136,"据国博所藏信函及公开释文","note");
        return;
      }
      case "held":
        rect(g,24,74,92,50,sand,ink,4);
        path("M53 74v-9h32v9m-45 0v50m60-50v50",lineColor);
        appear(path("M95 59v27m-11-13h22",rust,"none",2.6),320);
        break;
      case "restricted":
        slide(page(28,61,67,68),-12,0);
        path("M100 103h28m-12-10v19",rust,"none",2.6);
        break;
      case "write":
      case "archive-letter":
        slide(page(28,54,75,80),-13,0);
        path("M48 112l54-42m-4-6 7 6-54 46-8 2Z",rust,sand,1.5);
        break;
      case "addressee":
      case "others":
        slide(envelope(24,74,91,50),-15,0);
        break;
      case "envelope":
        slide(page(46,50,54,59),0,-18);
        slide(envelope(23,85,102,47),0,12,190);
        break;
      case "talks":
        path("M21 111l16-39h83l-11 39Z",ink,sand);
        path("M31 111v17m71-17v17m-58-47h29m-33 9h26m22-9h20m-23 9h20",lineColor);
        slide(page(60,83,33,34),0,-18,220);
        break;
      case "permit":
        slide(page(27,54,75,77),-11,0);
        appear(path("M92 110l9 9 24-27",jade,"none",3),330);
        break;
      case "arrived":
      case "archive-ship":
        rect(g,21,72,106,49,white,lineColor,4);
        path("M40 77v39",lineColor,"none",1.4);
        path("M52 99h56l-7 10H60Zm15-1v-14h14v14m3-1v-9h10v9",blue,sand);
        break;
      case "book-en":
      case "book-wait":
      case "book-cn":
        slide(book(40,51,bookWidth,84,state==="book-cn"?rust:jade),-14,0);
        break;
      case "editions": {
        slide(book(33,51,52,74,jade),-14,0);
        slide(book(90,51,52,74,rust),10,0,180);
        label(57,141,"1954","date");
        label(115,141,"1958","date");
        label(157,76,title,"title");
        label(157,103,"两版皆为版式示意");
        return;
      }
      case "institute":
        rect(g,52,57,41,25,sand);
        path("M73 82v12m-42 10V94h83v11",lineColor);
        for(const x of [30,72,114])appear(circle(x,116,9,x===72?sand:white,ink),x*2);
        break;
      case "next":
        path("M17 115l30-34 16 16 26-34 33 52",jade);
        rect(g,67,94,23,23,sand,lineColor);
        path("M65 118h31",rust);
        break;
      default:
        for(const x of [44,95]){
          circle(x,88,21,sand,lineColor); circle(x,88,7,white,ink);
        }
        path("M44 108h51",rust);
    }
    label(139,76,title,"title");
    label(139,105,detail);
  }
  window.tourQianLetterStage={cards,draw};
})();
