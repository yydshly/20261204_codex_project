(() => {
  const cards = {
    "rail":["paper","上一回 · 陇海铁路","从洛阳向西","逃荒列车开往陕西","train"],
    "turn":["paper","1942年5月 · 山西辽县","往北是一片山","太行山里的麻田","north"],
    "letter":["paper","太行前方总部 · 晚间","给延安写一封信","左权 · 八路军副参谋长","paper"],
    "hq":["paper","八路军前方总部","曾驻山西武乡","后来迁驻辽县","house"],
    "valley":["paper","辽县 · 麻田","清漳河穿过山谷","旧址就在麻田","valley"],
    "connect":["paper","晋冀交界 · 太行根据地","山谷里有两处驻地","总部与一二九师","valley"],
    "offices":["paper","麻田 · 山里的人","办报、后勤、运输","机关也要在村里过日子","office"],
    "staff":["paper","八路军前方总部","左权协助彭德怀","处理华北前方军务","staff"],
    "separate":["paper","晋东南与延安 · 两地","一家三口分开","日常消息靠来信","family"],
    "nursery":["paper","陕北 · 延安","太北住在保育院","刘志兰在延安学习","family"],
    "telegram":["paper","1942年 · 刘志兰来电","如果有变故","孩子该怎么办","wire"],
    "closein":["paper","太行根据地 · 1942年5月","日军扫荡逼近","驻地陆续准备转移","ridge"],
    "writing":["paper","五月二十二日晚 · 回信","左权致刘志兰","叮嘱她去看女儿","paper"],
    "child":["paper","信里问起女儿","太北近来怎么样","有空就去保育院看看","family"],
    "imagine":["paper","左权家书中的想象","北北爬进怀里","一会儿是妈妈，一会儿是爸爸","family"],
    "quote":["paper","五月二十二日家书 · 节录",undefined,undefined,"paper"],
    "decide":["paper","信里说的变故","孩子如何安置","由刘志兰决定","paper"],
    "postscript":["paper","左权家书 · 信末节录","明日准备搬家了","信里写的是转移计划","paper"],
    "disperse":["paper","5月19日以后 · 太行","各机关陆续转移","办报、卫生、后勤人员","office"],
    "shelter":["paper","山地中的百姓","老弱妇幼分散隐蔽","只标山地范围","ridge"],
    "approximate":["paper","5月24日夜前后","去晋冀交界山地","地图只画大致方向","ridge"],
    "split":["paper","5月25日 · 十字岭","分路转移","山上还有非战斗人员","split"],
    "out":["paper","十字岭 · 部分人员撤出","彭德怀、罗瑞卿带队","总部和北方局人员","split"],
    "cover":["paper","十字岭 · 仍有人未脱险","左权留下掩护","继续组织后勤等人撤离","staff"],
    "loss":["paper","5月25日 · 十字岭","左权牺牲","时年三十七岁","quiet"],
    "he-yun":["paper","5月28日 · 同一次反扫荡","何云也牺牲了","《新华日报》华北版社长","office"],
    "wounded":["paper","晋冀交界 · 太行山","有人走散，有人负伤","还有人在山中等接应","ridge"],
    "rope":["paper","涉县 · 庄子岭一带","放下一根采药的绳","李才清一家接应伤病员","rope"],
    "porridge":["paper","庄子岭 · 夜间","陶罐里装小米粥","给隐蔽的伤员送去","pot"],
    "rope-memory":["paper","涉县一二九师纪念馆","留下一截麻绳","伤病员后来归队","rope"],
    "arrived":["paper","延安 · 1942年","先听到消息，后收到信","刘志兰留着这封信","paper"],
    "kept":["paper","1982年 · 家书保存","母亲把家书交给女儿","刘志兰交给左太北","family"],
    "county":["paper","1942年9月 · 山西","辽县改名为左权县","县名留下了他的姓名","stone"],
    "memory":["paper","今天 · 左权县北艾铺村","十字岭突围战纪念园","可寻访的太行旧址","stone"],
    "next":["paper","下一篇 · 冀中平原","往东到河北清苑","冉庄 · 地底下的一条路","north"],
  };
  function draw({panel,state,title,detail,text:quoteText,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-zq-"+style);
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



    function document(envelope){
      rect(26,58,89,65,paper,sand,3);
      if(envelope){
        line("M26 59L70 98L115 59M26 122L52 86M115 122L88 86",sand,1.4);
        dot(70,96,4,red);return;
      }
      rect(34,65,4,50,red);
      for(let i=0;i<6;i++)line("M"+(46+i*10)+" 65v"+(i%2===0?45:36),sand,1.15);
    }
    function hills(){
      line("M16 111L44 78L59 96L85 58L122 111Z",ink,1.7,light);
      line("M36 88L44 78L51 88M75 72L85 58L96 75",jade,1.3);
    }
    function house(x,y){
      line("M"+(x-19)+" "+(y-18)+"l19 -13l19 13Z",ink,1.5,jade);
      rect(x-14,y-18,28,20,light,ink);
      rect(x-4,y-11,8,13,sand,ink);
    }
    function vector(d,color=jade){
      return line(d,color,2.1,"none",{"stroke-dasharray":"4 3"});
    }
    line("M135 47V131","#c9b48e",1);
    if(state==="quote"){
      document(false);
      const split=quoteText.indexOf("，")+1;
      text(146,75,quoteText.slice(0,split),"verse");
      text(146,103,quoteText.slice(split),"verse");
      return;
    }
    switch(cards[state][4]){
      case "train":
        line("M15 110H122M15 117H122",blue,1.75);
        for(let x=19;x<124;x+=11)line("M"+x+" 108v12",sand,1);
        slide(group(59,102,1,()=>{
          rect(-29,-16,32,16,light,ink,2);rect(8,-11,26,11,jade,ink,2);
          rect(27,-20,4,9,ink);dot(-20,3,4,ink);dot(22,3,4,ink);
        }),24,0,1350);
        text(63,68,"陇海铁路");break;
      case "north":
        vector("M32 117L105 63");line("M93 63H105V75",jade,2.2);
        dot(32,117,4,red);dot(105,63,4,jade);text(34,83,state==="next"?"往东":"往北");break;
      case "paper":
      case "wire":
        slide(group(0,0,1,()=>document(state!=="writing")),state==="postscript"?0:-9,5,780);
        if(state==="telegram")vector("M28 56h80M100 50l8 6l-8 6",blue);
        break;
      case "house":
        hills();house(65,115);break;
      case "valley":
        hills();line("M23 121Q44 87 66 110T121 89",blue,3);
        dot(63,109,4.2,red);text(63,129,"清漳河");break;
      case "office":
        house(73,110);person(28,119,jade,.74);person(111,119,red,.73);break;
      case "staff":
        person(49,109,red,1.4);
        if(state==="cover"){
          vector("M68 96L117 96M110 90L117 96L110 102");
          slide(person(102,121,jade,.83),-17,0,1250);
        } else person(94,112,jade,1.24);
        break;
      case "family":
        person(52,115,red,1.35);person(86,115,jade,.81);
        if(state==="kept" || state==="separate")slide(group(75,77,.38,()=>{
          rect(-16,-10,32,22,paper,ink,3);line("M-16 -10L0 3L16 -10",sand,1.5);
        }),-15,0,1300);
        break;
      case "ridge":
        hills();dot(82,99,4,red);
        if(state==="shelter")slide(person(65,117,jade,.67),-22,0,1000);
        if(state==="closein")vector("M22 59L36 78M111 55L102 75",red);
        break;
      case "split":
        hills();
        slide(person(39,113,jade,.73),21,-8,1230);
        slide(person(99,113,jade,.8),-23,-8,1230,100);
        vector("M70 91L42 104M70 91L98 104");break;
      case "quiet":
        hills();run(dot(83,100,5.9,red),[{opacity:1},{opacity:.45}],1280);break;
      case "rope":
        if(state==="rope"){
          line("M19 66H53l11 14v36h57",ink,1.8,light);
          run(line("M43 68Q70 64 74 84V117",sand,3),[{strokeDasharray:"0 90"},{strokeDasharray:"90 0"}],1250);
        }else line("M25 107C28 52 105 57 107 91S48 120 52 87Q57 61 114 81",sand,3);
        break;
      case "pot":
        line("M43 74H100L96 100Q94 122 72 123Q47 122 46 100Z",ink,2,sand);
        line("M55 75q16 -24 35 0M50 94H95",ink,2);break;
      case "stone":
        hills();line("M61 114V82Q72 69 83 82V114Z",ink,1.6,paper);
        rect(55,114,35,6,sand,ink);break;
    }
    text(146,79,title,"title");
    text(146,105,detail,"detail");
  }
  window.tourZuoQuanStage={cards,draw};
})();
