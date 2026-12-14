(() => {
  // The two archive images are credited in tour-materials. Other insets are diagrams.
  const cards={
    cross:["paper","徐州会战以后","两条铁路交在徐州","从这里转看沿海","cross"],
    coast:["paper","1938年10月","广州失守","沿海输入愈发困难","dock"],
    cargo:["paper","海外物资","药品和汽油","怎么送进内地","cargo"],
    link:["paper","1938年底 · 西南","昆明通了公路","另一头在缅甸","truck"],
    dock:["paper","第一程 · 海运","海船卸货","缅甸仰光港","dock"],
    rail:["paper","第二程 · 铁路","过曼德勒转向东北","火车开往腊戍","rail"],
    transfer:["paper","腊戍 · 货物换装","铁轨到头了","货物得搬上汽车","load"],
    truck:["paper","第三程 · 滇缅公路","过畹町进云南","翻山向昆明","truck"],
    missing:["paper","路通之后","缺司机，也缺修理工","西南运输处向海外求助","tools"],
    call:["paper","新加坡 · 动员旧照","陈嘉庚","南侨总会组织招募","photo"],
    notice:["paper","1939年2月 · 第六号通告","会开车，会修车","具备一项就可接洽","tools"],
    pledge:["paper","南侨总会 · 通告节录",undefined,undefined,"sheet"],
    sign:["paper","各地华侨筹赈会","就近报名","筹赈会帮助筹旅费","sheet"],
    number:["paper","从南洋出发","首批八十人","先后三千多人回国","crowd"],
    letter:["paper","槟城 · 家书刊页","白雪娇写给父母","临行前告别","photo"],
    drop:["paper","白雪娇的比喻","水滴汇成海","愿意出自己那一份力","drop"],
    flowers:["paper","李月美 · 报名前","跟同学卖花","把钱捐作抗战之用","flowers"],
    refused:["paper","第一次报名","会开车的女青年","没有被接收","sheet"],
    admitted:["paper","再报一次","换上弟弟的衣服","另一个报名点收下了她","sheet"],
    apprentice:["paper","女儿陈渝萍回忆","陈金福，修理工","十一岁进修车厂","tools"],
    batch:["paper","1939年 · 第八批","陈金福离开新加坡","回国参加运输","sheet"],
    inland:["paper","经越南 · 站点不详","坐火车去昆明","这里只标途经方向","rail"],
    training:["paper","昆明 · 到达后","先集训，再分队","编入运输大队","crowd"],
    station:["paper","车坏了谁来修","沿线车站和修理厂","都安排了修理人员","tools"],
    load:["paper","腊戍 · 公路起点","装货上车","面粉、轮胎、药品","load"],
    relay:["paper","畹町至芒市一带","分段接运","卸下，换车，再出发","relay"],
    pass:["paper","公路向东","从芒市经龙陵","翻山去怒江","truck"],
    salween:["paper","第一道江 · 怒江","过惠通桥","往保山方向走","bridge"],
    mekong:["paper","第二道江 · 澜沧江","过功果桥","再往下关","bridge"],
    arrival:["paper","公路东端","物资运抵昆明","两处江面都得过得去","truck"],
    board:["paper","陈渝萍讲随车的物件","一块木板","也得跟着货车走","board"],
    bed:["paper","木板的第一种用法","车厢里堆满了货","夜里搭起来当床","bed"],
    pave:["paper","木板的第二种用法","遇到不平的路面","铺下去垫路","pave"],
    alarm:["paper","陈金福 · 躲避空袭","车翻进田里","地图不标事故地点","alarm"],
    form:["paper","1941年 · 检修车表","7月18日遇险","8月16日表上有记载","sheet"],
    check:["paper","到站之后","先检修，再清洁","为下一趟做准备","tools"],
    rain:["paper","博物馆讲述 · 李月美","雨天的山路","土路变得泥泞","rain"],
    wait:["paper","遇上塌方","车停在山里","人守着物资","wait"],
    bend:["paper","1940年5月 · 弯道未详","李月美翻车负伤","一名机工经过","bend"],
    help:["paper","驾驶室旁","同行把她救出来","送往医院","help"],
    nurse:["paper","伤愈以后","李月美做了护士","在机工卫生所工作","nurse"],
    east:["paper","澜沧江 · 东边的桥","功果桥遭到轰炸","附近乡亲也来帮忙","broken"],
    drums:["paper","乡亲、机工和工程人员","找来空油桶","扎成浮船","drums"],
    deck:["paper","先扎桶，再铺板","把木板架在上面","接成浮桥","deck"],
    floating:["paper","澜沧江 · 浮桥示意","车又能过江了","公路恢复通行","floating"],
    west:["paper","怒江 · 西边的桥","惠通桥","从缅甸来的日军逼近","bridge"],
    broken:["paper","1942年5月","中国守军炸断桥梁","阻止日军过江","broken"],
    stranded:["paper","桥断以后","滞留在怒江西岸","有人没能撤回来","broken"],
    family:["paper","芒市 · 运输途中结缘","陈团圆和郎玉宝","在这里成了家","family"],
    loss:["paper","1944年 · 芒市","陈团圆和三名战友","在断桥两年后遇害","loss"],
    child:["paper","家人的记忆","父亲遇害时","儿子才三个月大","child"],
    home:["paper","战后 · 复员","有人返回南洋","有人留在国内","sheet"],
    stay:["paper","修理工陈金福","战后留在国内","女儿后来讲起他的路","tools"],
    request:["paper","从司机到护士","李月美的归程","档案留下一条线索","sheet"],
    cable:["paper","1948年10月6日 · 档案目录","李月美申请改送回籍","云南省侨务处发电","sheet"],
    unknown:["paper","这件公文能证明什么","有申请的记录","不能据此确定抵家日","sheet"],
    stone:["paper","畹町 · 纪念碑","叶晓东为父辈守碑","父亲叫陈团圆","stone"],
    empty:["paper","纪念馆的展板","名字旁的空相框","还没有父亲的照片","empty"],
    group:["paper","机工后人捐赠 · 构图示意","一张六人合影","照片里有父亲吗","group"],
    back:["paper","2019年 · 识别线索","看后排右边","还要查档案","back"],
    recognize:["paper","档案与合影比对","陈传圆，陈团圆","叶晓东找到了父亲","back"],
    next:["paper","下一篇 · 1940年冬","从西南转向东北","吉林濛江，杨靖宇","next"],
  };

  // One lorry design for both the moving road marker and the enlarged transfer diagrams.
  function truck(parent,svg){
    const g=svg(parent,"g",{"stroke-width":.85,stroke:"#213f3c","stroke-linejoin":"round"});
    svg(g,"rect",{x:-16,y:-9,width:18,height:12,rx:2,fill:"#f3ce91"});
    svg(g,"polygon",{points:"-17,-4 2,-4 2,-8 8,-8 11,-2 15,-1 16,5 -17,5",fill:"#206459"});
    svg(g,"polygon",{points:"4,-6 7,-6 9,-2 4,-2",fill:"#fff5d9"});
    for(const x of [-13,-7,-1])svg(g,"rect",{x,y:-8,width:.75,height:10,stroke:"none",fill:"#804522"});
    svg(g,"rect",{x:-17,y:3,width:34,height:2,fill:"#b4633a"});
    for(const cx of [-10,10]){
      svg(g,"circle",{cx,cy:5,r:3.4,fill:"#203b38",stroke:"#fff6dd"});
      svg(g,"circle",{cx,cy:5,r:1.4,fill:"#eadbb6"});
    }
  }

  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-nq-"+style);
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

    const motif=cards[state][4];
    line("M135 47V131","#c9b48e",1);
    const vehicle=(x,y,s=2)=>group(x,y,s,()=>truck(g,svg));
    const water=()=>{
      rect(13,109,111,18,"#cedeD8");
      for(let i=0;i<2;i++){
        const d="M20 "+(115+i*7)+" q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0";
        slide(line(d,blue,1.5),i?5:-5,0,2200);
      }
    };
    function crate(x,y,size=19){
      return group(x,y,1,()=>{
        rect(0,0,size,size,light,ink);
        line("M1 1L"+(size-1)+" "+(size-1)+"M1 "+(size-1)+"L"+(size-1)+" 1",sand,1.7);
      });
    }
    function plank(x,y,w){
      return group(x,y,1,()=>{rect(0,0,w,7,"#d19858","#704424");
        line("M5 3h"+(w-14),paper,.7);dot(3,4,1,ink);dot(w-3,4,1,ink);});
    }
    function hills(){
      line("M14 99L38 59L52 74L79 48L123 97V107H14Z",jade,1,"#c8d6be");
      line("M14 100L49 78L76 100L100 70L123 96V107H14Z",jade,1,"#8bad96");
    }
    switch(motif){
      case "cross":
        for(const turn of [0,90]) {
          const rails=group(69,87,1,()=>{
            line("M-43 -4H43M-43 4H43",ink,2);
            for(let n=-40;n<=40;n+=10)line("M"+n+" -6v12",sand,2);
          });
          rails.setAttribute("transform","rotate("+turn+")");
        }
        dot(69,87,9,paper);dot(69,87,6,red);break;
      case "dock":
        water();rect(18,91,102,5,ink);
        line("M24 95L37 109H101L116 95Z",ink,2,jade);
        rect(68,73,30,18,light,ink);rect(77,60,9,13,red,ink);
        line("M26 91V52L60 65H26M54 65V72",ink,2);
        slide(crate(45,72,18),0,-6);break;
      case "cargo":
        crate(18,78,40);rect(32,88,12,20,paper);rect(28,94,20,8,paper);
        for(const x of [66,95]){
          rect(x,61,26,57,jade,ink,5);
          for(const y of [66,84,108])line("M"+x+" "+y+"h26",light,2);
        }break;
      case "rail":
        line("M13 108H123",ink,3);
        for(let x=18;x<119;x+=11)line("M"+x+" 112h5",sand,3);
        slide(group(20,98,1,()=>{
          rect(0,-23,34,24,light,ink);rect(40,-35,21,36,jade,ink);
          rect(44,-29,12,12,paper);rect(61,-20,31,21,jade,ink);
          rect(79,-34,8,14,red,ink);rect(76,-38,14,5,ink);
          for(const x of [7,26,48,66,84]){dot(x,3,6,ink);dot(x,3,2,light);}
        }),-9,0,1800);break;
      case "load": case "relay":
        line("M15 118H121",ink,2);
        vehicle(89,105,1.65);
        if(motif==="relay")vehicle(34,106,1.15);
        else {crate(16,98);crate(36,98);crate(17,78);}
        run(crate(69,75,14),[{transform:"translate(-36px,3px)"},{transform:"translate(-12px,-14px)"},{transform:"translate(0,0)"}],1700);
        break;
      case "tools":
        for(const r of [25,16,6])dot(52,91,r,r===16?light:ink);
        line("M105 55L91 69L97 78L113 67Q115 85 99 87L73 120L62 111L89 80Q79 58 105 55Z",ink,1.5,jade);
        dot(72,111,3,paper);break;
      case "photo":
        svg(g,"image",{href:"assets/tour/sources/nanqiao-"+(state==="letter"?"letter":"call")+".webp",
          x:12,y:44,width:115,height:88,preserveAspectRatio:"xMidYMid meet"});break;
      case "sheet":
        rect(28,55,75,73,light,sand);rect(35,48,74,74,paper,sand);
        rect(43,57,26,5,jade);
        for(let y=70;y<105;y+=9)line("M44 "+y+"h"+(y===97?28:55),sand,1);
        if(state==="refused"||state==="unknown")text(91,113,"？");
        else slide(line("M73 111L81 116L99 100",red,2.8),0,-4);
        break;
      case "crowd":
        for(let n=0;n<7;n++)slide(person(n<4?27+n*28:12+(n-4)*31+25,n<4?91:119,n<4?ink:jade,n<4?.87:1.1),0,6,680,n*90);
        break;
      case "drop":
        water();slide(line("M67 51Q40 91 67 96Q94 91 67 51Z",blue,2,"#a3cad6"),0,-5);
        break;
      case "flowers":
        for(const x of [39,69,100]){
          const y=x===69?62:78;
          line("M68 122L"+x+" "+y,jade,2);
          for(let n=0;n<5;n++)dot(x+8*Math.cos(n*1.257),y+8*Math.sin(n*1.257),6,red);
          dot(x,y,5,light);
        }line("M52 105H85L66 124Z",sand,1,light);break;
      case "board":case "bed":case "pave":
        if(motif==="pave"){
          line("M14 105H35L63 126L91 105H124",ink,2.2);
          slide(plank(25,97,83),0,-24);
          slide(vehicle(81,82,1.65),-32,0,1600,680);
        }else{
          crate(16,86,27);crate(16,60,25);crate(97,84,26);
          slide(plank(18,113,103),0,-15);
          if(motif==="bed"){dot(52,105,6,ink);rect(58,99,38,13,jade,ink,5);}
          else vehicle(70,76,1.4);
        }break;
      case "alarm":case "bend":
        hills();line("M25 126C37 92 118 129 92 92S37 79 52 56",paper,9);
        vehicle(87,97,1.28);dot(30,68,12,red);
        line("M30 60V69M30 74v1",paper,3);break;
      case "rain":case "wait":case "truck":
        hills();line("M13 111H124",sand,4);
        if(motif==="rain")for(let x=24;x<=116;x+=14)slide(line("M"+x+" 59l-6 15m3 9l-5 14",blue,1.5),4,-9);
        if(motif==="wait"){
          vehicle(46,95,1.55);person(82,111,red);
          line("M92 107L103 82L123 109Z",ink,1,sand);
        }else slide(vehicle(77,91,2.23),-23,0,1800);
        break;
      case "bridge":case "broken":
        water();
        line("M20 111V55M114 111V55",ink,4);
        if(motif==="bridge"){
          line("M16 92H122",ink,5);
          line("M20 56Q67 115 114 56",ink,2);
          for(let x=28;x<114;x+=10)line("M"+x+" "+(86-(x-67)**2/75)+"V93",ink,1);
        }else{
          line("M16 92H44L53 101M82 101L91 92H122",ink,4);
          line("M20 56L51 90M114 56L82 90",ink,2);
          line("M62 78L69 64M72 83L84 77M54 75L52 64",red,2);
        }break;
      case "drums":case "deck":case "floating":
        water();
        for(let i=0;i<5;i++){
          const x=27+i*21;
          slide(group(x,106,1,()=>{
            dot(0,0,10,ink);dot(0,0,8,jade);dot(2,-3,2,light);
          }),0,motif==="drums"?-24:0,700,90*i);
        }
        if(motif!=="drums")slide(plank(15,88,109),0,motif==="deck"?-29:0);
        if(motif==="floating")slide(vehicle(90,76,1.4),-48,0,2000);
        break;
      case "family":case "loss":case "child":
        line("M16 81L67 49L121 81M25 76V119H113V76",sand,3);
        if(motif==="family"){person(54,118,jade,1.25);person(82,118,red,1.15);}
        if(motif==="loss")for(let i=0;i<4;i++)dot(39+i*20,98,4,red);
        if(motif==="child"){dot(69,80,8,ink);line("M53 89L82 85L70 115Z",jade,2,light);}
        break;
      case "help":case "nurse":
        if(motif==="help"){person(28,117,ink,1.35);slide(person(110,117,jade,1.35),8,0);}
        rect(56,67,24,16,paper,jade);
        rect(42,77,54,41,jade,ink,4);rect(65,85,8,24,paper);rect(57,93,24,8,paper);break;
      case "stone":
        rect(29,119,83,7,ink);rect(38,111,65,8,jade);
        line("M48 111V63L70 48L92 63V111Z",ink,2,light);
        line("M68 63V98M74 63V98",sand,2);
        person(107,120,red,.85);break;
      case "empty":case "group":case "back":
        rect(16,52,106,72,ink);rect(21,57,96,62,paper);
        if(motif==="empty")rect(29,65,80,46,light,sand);
        else for(let n=0;n<6;n++){
          const x=36+(n%3)*31,y=n<3?73:98;
          const color=motif==="back"&&n===2?red:jade;
          dot(x,y-4,6,color);rect(x-10,y+4,20,10,color,"none",5);
        }break;
      case "next":
        line("M24 116L109 59L90 61M109 59L102 77",jade,2);
        dot(24,116,5,red);text(36,89,"西南");text(100,97,"东北");break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourNanqiaoStage={cards,draw,truck};
})();
