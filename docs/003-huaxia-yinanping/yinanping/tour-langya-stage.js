(() => {
  const cards = {
    stone:["paper","湖北宜城 · 上一篇","同难官兵公墓","纪念一同牺牲的人","stone"],
    locate:["paper","1941年9月 · 河北","易县西南的狼牙山","太行山北段","locate"],
    five:["paper","狼牙山一战","五名战士","七连六班","five"],
    tworeturn:["paper","还有后来的事","两人获救","三人牺牲在山上","outcomes"],
    rail:["paper","从北平往南","平汉铁路","经过保定、石门","rail"],
    blocks:["paper","铁路沿线","日军控制交通","用据点封锁往来","rail"],
    ridge:["paper","向铁路以西看","晋察冀根据地北岳区","狼牙山在山地里","mountain"],
    shelter:["paper","1941年秋 · 扫荡加紧","百姓进山避险","易县等四县军民","people"],
    pressure:["paper","九月下旬","日伪军逼近","狼牙山一带","closed"],
    people:["paper","山里要先带走的人","机关人员和百姓","还有地方游击队","people"],
    support:["paper","外围部队接应","杨成武组织转移","争取让军民先出山","support"],
    opening:["paper","向东北侧看","有了转移机会","只标方向","support"],
    depart:["paper","七连和民兵掩护","百姓、机关先走","七连随后撤出","depart"],
    rear:["paper","离开的人走了一段","还要留下后卫","由七连六班断后","rear"],
    roster:["paper","9月25日 · 七连六班","五人名单",undefined,"roster"],
    leaders:["paper","班长与副班长","五人名单",undefined,"roster"],
    soldiers:["paper","三位战士","五人名单",undefined,"roster"],
    time:["paper","七连六班的任务","拖住追来的敌人","给其他人争取时间","rear"],
    report:["paper","一分区战斗详报","六班正掩护转移","记在当年军区材料中","record"],
    blocked:["paper","战斗详报记述","退路被截断","六班仍继续抵抗","closed"],
    choice:["paper","葛振林后来回忆","担心追兵跟过来","看图上两条不同去向","fork"],
    uphill:["paper","据葛振林回忆","往棋盘陀顶峰退","走向与外撤队伍分开","uphill"],
    cliffs:["paper","棋盘陀 · 地形示意","三面是悬崖","具体山路没有定论","cliffs"],
    last:["paper","9月25日 · 棋盘陀","弹药用尽","战斗到了最后","mountain"],
    silence:["paper","五人最后到了崖边","最后跳崖","随后记下了各人结局","cliffs"],
    loss:["paper","三人牺牲，两人受伤","五人结局",undefined,"outcomes"],
    hurt:["paper","三人牺牲，两人受伤","五人结局",undefined,"outcomes"],
    branches:["paper","葛振林回忆","在山腰被树枝挂住","葛振林和宋学义负伤","branches"],
    return:["paper","军区战斗详报","获救后归队","葛振林、宋学义","people"],
    gazetteer:["paper","曲阳地方志记录","于药夫","由当地人救助","aid"],
    revisit:["paper","《人民日报》寻访","写作「余药夫」","记述救援的另一出处","record"],
    help:["paper","《人民日报》寻访","李元忠也曾帮忙","材料对救助细节记法不同","aid"],
    versions:["paper","对照两种记载","名字有不同写法","于药夫 · 余药夫","record"],
    early:["paper","十月初的消息","标题写作七人殉国","早期所获情况不完整","record"],
    order:["paper","1941年10月18日 · 训令","三人牺牲，两人负伤","核对五人的结局","record"],
    paper:["paper","1941年11月5日 · 第四版","《晋察冀日报》","记者沈重采访通讯","newspaper"],
    headline:["paper","1941年11月5日 · 通讯",undefined,undefined,"newspaper"],
    ge:["paper","葛振林","后来还在部队","离休后去学校讲述","survivors"],
    song:["paper","宋学义","回到河南北孔村","参加家乡建设","survivors"],
    film:["paper","后世电影","《狼牙山五壮士》","结尾停在跳崖一幕","film"],
    record:["paper","当年的记录与回忆","两人获救归队","报刊和地方材料续上后事","record"],
    three:["paper","最初为三位烈士立碑","马宝玉等三人","建在狼牙山上","stone"],
    today:["paper","今日 · 棋盘陀","五勇士纪念塔","仍在狼牙山主峰一带","stone"],
    keep:["paper","在狼牙山","为撤离争取时间","记下留在后面的人","rear"],
    next:["paper","下一篇 · 1942年","河南洛阳","沿陇海铁路去看逃荒人","rail"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-ly-"+style);
    const run=(node,frames,duration=1300,delay=0)=>move(node,frames,{duration,delay,easing:"ease-in-out"});
    const slide=(node,dx,dy=0,ms,delay)=>run(node,[{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"translate(0,0)"}],ms,delay);
    // Fixed positions and cue-relative movements live on separate SVG groups.
    function group(x,y,s,draw){
      const parent=g;
      const layer=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+s+")"});
      g=svg(layer,"g");
      const node=g;
      draw();g=parent;
      return node;
    }

    function person(x,y,coat=jade,scale=1){
      return group(x,y,scale,()=>{
        line("M-2 -9L-5 0M2 -9L6 0",ink,3);
        line("M-6 -9L-4 -21H4L6 -9Z",coat,2,coat);
        dot(0,-27,4.3,ink);line("M-5 -28H6",coat,2.5);
      });
    }



    const motif = cards[state][4];
    const names = ["马宝玉","葛振林","胡德林","胡福才","宋学义"];
    const colors = ["#a04d34","#276a66","#90613a","#345f7d","#5a5e3a"];
    function squad() {
      for (let index=0;index<5;index++) {
        const x=41+64*index;
        const selected=state==="roster" || (state==="leaders" ? index<2 : index>=2);
        const figure=person(x,79,selected?colors[index]:sand,1.06);
        if (selected) run(figure,[{opacity:.25},{opacity:1}],460,index*70);
        text(x,101,names[index]);
        text(x,121,["班长","副班长","战士","战士","战士"][index],"small");
      }
    }
    function outcomes() {
      const survivors=state==="hurt" || state==="tworeturn";
      const groups=[[0,2,3],[1,4]];
      for (const [index,rows] of groups.entries()) {
        const x=index===0?20:180, color=index===0?red:jade;
        rect(x,47,140,26,index===0?"#eddcc5":"#dfeadc",sand,3);
        text(x+70,65,index===0?"三人牺牲":"两人负伤生还","label");
        rows.forEach((id,row)=>{
          const opacity=(index===1)===survivors?1:.78;
          const y=88+row*18;
          const circle=dot(x+37,y-4,3.4,color);
          circle.setAttribute("opacity",opacity);
          text(x+80,y,names[id]);
        });
      }
    }
    if(motif==="roster") {squad();return;}
    if(motif==="outcomes") {outcomes();return;}
    const ridge=(color=ink)=>{
      line("M15 117L34 87L55 103L80 62L101 84L123 117Z",color,1.7,light);
      line("M69 79L80 62L92 75M24 104L34 87L45 95",jade,1.5);
    };
    const turns=(color=jade)=>line("M22 114L51 104L64 83L86 88L106 68M96 69L106 68L105 79",color,2,"none",{"stroke-dasharray":"5 3"});
    const article=()=>{
      rect(36,52,62,75,paper,ink,2);
      line("M45 65H85",red,2.4);
      for(let index=0;index<6;index++)line("M45 "+(75+index*7)+"H"+(index===5?71:87),sand,1.1);
    };
    const photo = (name) => svg(g,"image",{
      href:"assets/tour/sources/langya-"+name+".webp",x:13,y:43,width:115,height:91,preserveAspectRatio:"xMidYMid meet",
    });
    line("M135 47V131","#c9b48e",1);
    switch (motif) {
      case "stone":
        ridge();
        rect(49,115,46,8,sand,ink);
        line("M58 115V67Q72 54 86 67V115Z",ink,1.6,paper);
        line("M72 71V102",sand,2);break;
      case "locate":
        ridge();
        dot(82,83,5,red);line("M91 68L111 54",jade);text(109,65,"易县");break;
      case "five":
        for(let i=0;i<5;i++)person(25+i*21,113,colors[i],.82);
        break;
      case "rail":
        line("M69 50V127M82 50V127",blue,1.8);
        for (let row=0;row<9;row++)line("M64 "+(54+row*9)+"h23",sand,1.7);
        for (let row=0;row<3;row++)dot(75,57+row*32,3.9,state==="blocks"?red:jade);
        break;
      case "mountain":
        ridge();if(state==="last")dot(80,73,4,red);
        break;
      case "people":
        ridge();for(let i=0;i<4;i++)person(34+20*i,124,i%2===0?jade:sand,.85);
        break;
      case "closed":
        ridge();svg(g,"ellipse",{cx:76,cy:98,rx:38,ry:24,fill:"none",stroke:red,"stroke-width":2,"stroke-dasharray":"5 4"});break;
      case "support":case "depart":
        ridge();turns();
        if(motif==="depart"){
          for(let i=0;i<3;i++)slide(person(61+i*19,99-i*8,i?jade:sand,.85),-23,18,1140,i*145);
        }else dot(106,68,5,red);
        break;
      case "rear":
        line("M38 59L47 65L38 72",jade,2);
        for(let i=0;i<3;i++)slide(person(59+i*17,74+i*4,sand,.68),-20,0,1130,i*100);
        for(let i=0;i<5;i++)person(25+i*20,123,colors[i],.75);
        break;
      case "record":
        slide(group(0,0,1,article),13,0,650);
        break;
      case "fork":
        line("M24 118L58 92L100 62M58 92L103 110",sand,2.2,"none",{"stroke-dasharray":"5 4"});
        dot(58,92,4,red);text(98,58,"出山");text(103,127,"上山");break;
      case "uphill":
        ridge();turns(red);
        slide(dot(106,68,4,red),-46,29,1450);break;
      case "cliffs":
        line("M37 109L55 65L93 63L107 120H23Z",ink,1.6,light);
        line("M55 66L47 113M68 66L61 106M94 63L88 120",sand,1.5);
        break;
      case "branches":
        line("M41 116Q61 91 72 66M56 93L107 82M68 81L39 64M74 69L93 51",sand,4);
        dot(52,84,4,jade);dot(87,86,4,jade);
        break;
      case "aid":
        person(44,111,sand,1.29);person(96,113,blue,1.1);
        line("M51 92L89 101",jade,3);break;
      case "newspaper":
        photo("newspaper");
        if(state==="headline") {
          text(146,79,"棋盘陀上的","title");
          text(146,106,"五个“神兵”","title");return;
        }
        break;
      case "survivors":
        person(49,112,jade,1.5);person(91,112,sand,1.5);break;
      case "film":
        rect(18,51,103,72,ink);
        rect(28,64,83,45,paper,sand);
        for(let index=0;index<6;index++){
          rect(24+index*16,54,8,6,light);
          rect(24+index*16,113,8,6,light);
        }
        line("M36 101L60 78L73 94L90 75L105 101Z",jade,1.5,light);break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourLangyaStage = {cards,draw};
})();
