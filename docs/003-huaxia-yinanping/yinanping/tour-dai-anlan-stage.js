(() => {
  const cards = {
    "east-sea":["paper","上一回 · 舟山外海","渔船在东极海面","时间拨回1942年春","wave"],
    burma:["paper","1942年春 · 英属缅甸","由海湾望向仰光","这里连着中国西南","globe"],
    supply:["paper","太平洋战争爆发后","保住物资通道","仰光—腊戌—云南","crates"],
    harbor:["paper","仰光 · 缅甸南部","物资从海上进港","在码头换到陆上","wave"],
    rail:["paper","港口到缅甸内陆","仰光至腊戌","经同古和曼德勒","train"],
    road:["paper","腊戌与畹町之间","装车走滇缅公路","过境后开往昆明","truck"],
    motor:["paper","1942年春 · 滇缅线","远征军由此入缅","协助英军，护交通线","truck"],
    arrival:["paper","中国远征军 · 先头部队","戴安澜带200师","由滇缅方向进缅甸","people"],
    handover:["paper","1942年3月 · 同古","接替英军防守","同古也叫东吁","town"],
    fall:["paper","3月8日 · 仰光","仰光失守","日军沿交通线北上","globe"],
    city:["paper","同古 · 仰光以北","守住北上的路","为撤离和集结争取时间","town"],
    pressure:["paper","同古守城 · 3月下旬","日军进逼同古","第200师守城多日","town"],
    isolation:["paper","同古与后方之间","补给、增援没跟上","城中仍有守军","gap"],
    cut:["paper","3月24日 · 城北","机场失守","后方联络更艰难","gap"],
    envelope:["paper","守城时写下两封信","信是留给家里的","一封致妻，一封致亲友","letter"],
    dear:["paper","第一封 · 寄语妻子","亲爱的荷馨","交代自己为何守同古","letter"],
    "letter-context":["paper","致王荷馨信 · 同古","与后方离得很远","部队在孤军作战","letter"],
    "first-quote":["paper","致王荷馨信 · 原文节录",undefined,undefined,"letter"],
    family:["paper","致王荷馨信 · 家中长辈","请妻子照料","也托付孩子的教养","family"],
    children:["paper","致王荷馨信 · 孩子","四个孩子","日后的家要她来操持","family"],
    friends:["paper","第二封 · 致三位亲友","有一件事要托付","替他照应家里","letter"],
    household:["paper","致亲友信 · 家中生计","家里的收入可能断掉","托亲友想办法","letter"],
    "other-quote":["paper","致亲友信 · 原文节录",undefined,undefined,"letter"],
    waiting:["paper","两封信写下时","部队仍在城里","伤员和同袍都要撤出","carry"],
    order:["paper","3月29日夜 · 军部命令","第200师撤出同古","向锡当河东面转移","order"],
    stretcher:["paper","三月底 · 撤出同古","官兵带伤员同行","有人要用担架抬","carry"],
    "two-withdrawals":["paper","三月底 · 地图方向示意","出了同古还在缅甸","后来还有回国的一段","turn"],
    taunggyi:["paper","1942年4月 · 掸邦","第200师攻回棠吉","后来战局再变","town"],
    "road-cut":["paper","1942年4月 · 腊戌","滇缅公路被切断","各部开始分路退却","gap"],
    north:["paper","1942年5月 · 缅北","部队往北找回国的路","和三月底撤城是两段","mountain"],
    civilians:["paper","1942年春 · 平民撤离","丁克尔·拉奥等人","由眉谬向印度走","people"],
    aid:["paper","英国议会答复 · 途中安置","供水、医疗和交通","离开住处仍需要接应","crates"],
    carry:["paper","5月18日 · 缅北退却途中","戴安澜负伤","同袍抬着他继续行进","carry"],
    rain:["paper","1942年5月 · 缅北","山地缺医少药","伤势一直在恶化","mountain"],
    loss:["paper","1942年5月26日","戴安澜在茅邦牺牲","距云南还有一段路","quiet"],
    where:["paper","缅北 · 行动日志的旧称","茅邦确址仍难核定","地图只标到缅北一带","mountain"],
    escort:["paper","缅北到云南 · 部队余部","郑庭笈继续带队","官兵护送遗体返国","people"],
    rejoin:["paper","回国途中 · 失散的官兵","有人重新加入队伍","跟着余部走向云南","people"],
    tengchong:["paper","1942年6月17日","到云南腾冲附近","还有路要向前走","turn"],
    yunlong:["paper","1942年6月 · 云南","部队转到云龙","日志记下了集体归程","turn"],
    saved:["paper","闻讯之后 · 家里","王荷馨养育子女","信里拜托的事继续往下做","family"],
    memorial:["paper","1948年 · 安徽芜湖","小赭山归葬地","后来的人在这里祭扫","stone"],
    records:["paper","多年以后 · 戴澄东","查父亲的行动日志","也寻找牺牲将士的姓名","file"],
    next:["paper","下一篇 · 1943年","常书鸿到莫高窟","有人开始保护石窟","caves"],
  };
  function draw({panel,state,title,detail,text:quote,svg,words,move}) {
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#293e36",green="#296751",red="#a44836",blue="#407689",paper="#fff6df",sand="#bf9a64",dune="#e6d2ac";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,fill="none",width=1.6,attrs={})=>svg(g,"path",{d,stroke,fill,"stroke-width":width,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,t,style)=>words(g,x,y,t,"tour-da-"+style);
    const run=(node,frames,duration=950,delay=0)=>move(node,frames,{duration,delay,easing:"ease-in-out"});
    function group(x,y,s,paint){
      const parent=g;
      const layer=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+s+")"});
      g=svg(layer,"g");
      const item=g;paint();g=parent;
      return item;
    }
    function person(x,y,s,tone=green){
      return group(x,y,s,()=>{
        line("M-2 -10L-5 0M3 -10L6 0",ink,"none",2.4);
        line("M-6 -10L-4 -22H4L6 -10Z",tone,tone,1.5);
        dot(0,-27,4,ink);
      });
    }
    function letter(open){
      rect(25,58,91,62,paper,sand,3);
      if(open){
        rect(33,65,4,45,red,red);
        for(let i=0;i<6;i++)line("M"+(46+i*11)+" 66v"+(i%2===0?42:33),sand,"none",1.2);
      }else{
        line("M26 59L71 94L115 59M26 118L52 82M115 118L89 82",sand);
        dot(71,93,4,red);
      }
    }
    function hills(){
      line("M14 113L39 77 56 88 88 56 125 113Z",ink,dune,1.6);
      line("M29 91L39 77 47 87M73 72L88 56 101 76",green);
    }
    function motion(node,from,to,ms=1300){
      run(node,[{transform:"translateX("+from+"px)"},{transform:"translateX("+to+"px)"}],ms);
    }
    line("M135 47V131","#c9b48e","none",1);
    if(state.endsWith("-quote")){
      run(group(0,0,1,()=>letter(true)),[{opacity:.25,transform:"translateY(7px)"},{opacity:1,transform:"translateY(0)"}],760);
      const lines=quote.includes("，")?quote.replace("，","，\n").split("\n"):[quote];
      lines.forEach((verse,index)=>text(146,lines.length>1?73+index*29:90,verse,"verse"));
      return;
    }
    switch(cards[state][4]){
      case "wave":
        for(const y of [103,114,124])line("M15 "+y+"q13 -6 26 0t26 0t26 0t26 0",blue);
        motion(group(67,91,1,()=>{
          line("M-21 5H24L16 15H-14Z",ink,sand,1.75);
          rect(-6,-10,17,15,paper,ink);
        }),-15,3);
        break;
      case "globe":
        line("M19 109h37l9 -24 16 -5 9 -18 25 -9",blue,"none",3);
        dot(66,92,5.5,red);dot(113,56,4.5,green);
        line("M70 85l31 -24m-8 0h8v8",green,"none",2);
        break;
      case "crates":
        for(const [x,y] of [[38,91],[70,91],[54,67]]){
          rect(x,y,30,23,dune,ink,1.3);line("M"+x+" "+y+"l30 23",sand);
        }
        break;
      case "train":
      case "truck":{
        const isRail=state==="rail";
        line("M14 114H124",isRail?blue:green,"none",2.3,isRail?{"stroke-dasharray":"3 3"}:{});
        motion(group(70,103,1,()=>{
          rect(-34,-20,38,20,dune,ink);rect(5,-13,23,13,green,ink);dot(-23,2,4.5,ink);dot(20,2,4.5,ink);
        }),-20,5,1360);
        break;
      }
      case "town":
        rect(23,86,42,30,dune,ink);rect(74,92,43,24,dune,ink);
        line("M23 86l21 -23 21 23M74 92l21 -18 22 18",ink,sand);
        line("M18 119h106",sand);
        break;
      case "gap":
        line("M22 90h35m31 0h31",green,"none",3,{"stroke-dasharray":"5 3"});
        dot(22,90,4,green);dot(119,90,4,green);
        line("M64 80l15 20m0 -20l-15 20",red,"none",2.8);
        break;
      case "letter":
      case "order":
        run(group(0,0,1,()=>letter(state!=="envelope")),[
          {opacity:.45,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}
        ],760);
        break;
      case "family":
        person(40,114,1.5,red);person(65,117,.93);person(82,118,.81);person(96,119,.691);person(111,120,.61);
        break;
      case "people":
        motion(person(48,113,1.15,red),-16,0,1160);motion(person(75,113,1.05),-16,0,1160);motion(person(102,113,.95),-16,0,1160);
        break;
      case "carry":
        motion(group(0,0,1,()=>{
          person(26,115,1.03);person(112,115,1.03);
          line("M28 101h82",ink,"none",2.3);
          line("M44 98l49 0",red,"none",4);dot(40,95,4,ink);
        }),-9,4,1420);
        break;
      case "turn":
        dot(27,112,4,red);line("M32 112Q54 91 72 95T115 63m-12 2 12 -2 -2 12",green,"none",2.4,{"stroke-dasharray":"4 3"});break;
      case "mountain":
      case "quiet":
        hills();
        if(state==="loss")run(dot(88,95,5,red),[{opacity:1},{opacity:.58}],860);
        if(state==="rain")for(const x of [29,47,65,97,115])line("M"+x+" 57l-7 16",blue,"none",1.15);
        break;
      case "stone":
        hills();
        line("M56 117V79Q70 66 84 79V117Z",ink,paper,1.6);rect(49,117,42,5,sand,ink);
        break;
      case "file":
        rect(31,69,76,50,dune,ink);rect(38,57,46,18,paper,ink);
        for(const y of [83,94,105])line("M43 "+y+"h48",sand);
        break;
      case "caves":
        hills();line("M41 113v-14q8-14 16 0v14m15 0V89q9-14 18 0v24",sand,"#fff1d2",1.5);break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"detail");
  }
  window.tourDaiAnlanStage={cards,draw};
})();
