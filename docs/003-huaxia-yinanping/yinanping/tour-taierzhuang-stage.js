(() => {
  // Panels follow narration cues. Railway diagrams and movements are schematic.
  const cards={
    school:["paper","昆明 · 西南联大","从留下的教室说起","回到西迁途中","school"],
    spring:["paper","1938年春 · 同一时间","师生往云南走","徐州一带已开战","rail"],
    twoDates:["paper","相隔一个多月","四月，台儿庄大捷","五月，徐州失守","dates"],
    north:["paper","从北往南看","山东济南","在徐州北边","north"],
    south:["paper","1937年12月","南京、济南相继失守","日军分据南北","south"],
    between:["paper","夹在两城之间","徐州仍由中国军队守","两条铁路在此交会","between"],
    vertical:["paper","南北 · 津浦铁路","从天津到浦口","南端在南京对岸","vertical"],
    cross:["paper","东西 · 陇海铁路","看两条线的交点","沿陇海线可以往西","cross"],
    supply:["paper","十字路口 · 徐州","兵员、物资在此转运","日军想接通南北","train"],
    offMain:["paper","放大看徐州东北","台儿庄不在干线上","先看临城","spur"],
    spur:["paper","从临城分出","支线绕向东南","途经枣庄、峄县","spur"],
    water:["paper","运河北岸","台儿庄在这里","河对岸的路通向哪里","canal"],
    junction:["paper","向南过河","赵墩接上陇海线","再往西就是徐州","join"],
    gate:["paper","为什么要守","守住这一条来路","不能代替整个徐州防线","join"],
    twoRoads:["paper","三月 · 两路日军","西面沿津浦线","东面从莒县往南","split"],
    holdEast:["paper","东路 · 临沂","庞炳勋部坚守","两路日军未能靠拢","hold"],
    relief:["paper","从临城向东","张自忠率部增援","第五十九军赶到临沂","relief"],
    teng:["paper","西路 · 回看滕县","川军师长王铭章","3月17日殉国","gate"],
    pressure:["paper","滕县失守以后","日军沿铁路南下","战火逼近台儿庄","southbound"],
    orders:["paper","徐州 · 第五战区","李宗仁指挥","庄内和外围各有任务","files"],
    outside:["paper","庄内与外围","一支守住台儿庄","另一支在外接应","hold"],
    sun:["paper","守住运河一线","孙连仲","第二集团军","canal"],
    chi:["paper","接防台儿庄","池峰城","第三十一师","gate"],
    lanes:["paper","从城墙到街巷","阵地几经易手","守军仍在庄内","houses"],
    tang:["paper","再看庄外","汤恩伯部在调动","方位示意，不定行军线","hold"],
    homes:["paper","驻军与住户","做工的人，谁管饭","先回徐州看一份约法","houses"],
    rules:["paper","夏次叔 · 起草约法","不准强拉民夫","这是对军队的要求","files"],
    rice:["paper","约法写下的责任","请人做工要给伙食","不能强拉人","rice"],
    record:["paper","约法能说明什么","约法写了该怎么做","看不出各家实领多少","files"],
    neighbors:["memory","李敬善回忆 · 那年还是孩子","街坊一起出力","帮守军挖战壕","neighbors"],
    civil:["paper","纪念馆照片所见 · 图为示意","往前送物资","往回抬伤员","pair"],
    away:["memory","居民回忆 · 警报响起","庄里人离开家","家里人后来又回来","neighbors"],
    bridge:["archive","徐州市档案馆 · 浮桥旧照","把桥面架在船上","原图未指明哪座桥","bridge"],
    boats:["archive","旧照 · 台儿庄前","船一条挨一条","一起撑起桥面","bridge"],
    westGate:["memory","张玉泉口述 · 西门外","士兵从浮桥过","伤员也从这里送","boats"],
    pair:["memory","卫生队 · 张玉泉","两人一副担架","把伤员送往后方","pair"],
    feet:["memory","张玉泉记住的位置","他个子矮，走在后头","抬伤员搁脚的那头","pair"],
    cloth:["paper","从前方到医院","敷料不够，用白布","包扎后尽快转送","cloth"],
    meal:["memory","张玉泉口述 · 病号饭","给伤员做酸汤面叶","面叶煮好，再加点醋","meal"],
    inside:["paper","庄内 · 池峰城部","担架兵往返的时候","庄里仍在打","gate"],
    flank:["paper","外围 · 汤恩伯部","从侧后方接应","不补具体迂回路线","relief"],
    counter:["paper","四月初","中国军队转入反攻","庄内、外围共同作战","relief"],
    won:["paper","4月7日 · 台儿庄大捷","日军向北退去","退向峄县、枣庄一带","back"],
    question:["paper","再看徐州","东北一路受挫","南北两头呢","between"],
    wide:["paper","拉远看两条干线","台儿庄只是一条来路","徐州仍在南北之间","cross"],
    northSouth:["paper","南北两面逼近","北边是山东","南边是淮河方向","pincer"],
    rail:["paper","五月中旬 · 徐州以西","通向后方的陇海线","支撑着前线补给","train"],
    broken:["paper","陇海铁路被截断","向西的通路断了","图示区段，不定位断点","broken"],
    stopped:["paper","西行受阻","火车堵在途中","兵员、物资难以转运","stopped"],
    food:["paper","再看补给","怎么把粮食送进来","又怎么把人送出去","rice"],
    files:["paper","苏圣雄研究 · 对读电报与日记","前线和统帅部","决定有先有后","files"],
    withdraw:["paper","5月16日 · 李宗仁","判断补给难以维持","决定撤出徐州","files"],
    different:["paper","同一时间 · 蒋介石","仍希望守住阵地","与前线判断有别","papers"],
    out:["paper","分路转移 · 只示方向","主力向西南突围","各部走的路并不一样","out"],
    fallen:["paper","5月19日","日军占领徐州","中国军队主力已撤出","fallen"],
    answer:["paper","四月与五月","先守住一条来路","后来要把人带出去","dates"],
    rubble:["archive","徐州市档案馆 · 战后旧照","家还在吗","台儿庄的乡亲回来了","rubble"],
    search:["archive","旧照 · 不指认具体家庭","乡亲在瓦砾中寻物","接下来听李家人的回忆","rubble"],
    three:["memory","李敬善回忆 · 先回家的人","爷爷、父亲和叔叔","先回去清理","neighbors"],
    home:["paper","等局面稳下来","一家老小才回去","自家房子还在","houses"],
    wall:["paper","李家旧宅 · 据口述示意","墙上满是窟窿","原先被打穿的地方","wall"],
    photo:["memory","老人向记者展示合影","他和自己家的墙","图为示意，并非原照","wall"],
    patch:["memory","旧墙上的白斑","打穿的地方","后来他拿泥堵上了","patch"],
    again:["memory","再看张玉泉","当年抬担架的年轻人","后来去了哪里","pair"],
    doctor:["paper","从护士到军医","回到家乡","继续在医院给人看病","cloth"],
    two:["paper","2012年 · 再回台儿庄","两位无名将士安葬","张玉泉赶来祭奠","stone"],
    lamp:["paper","七十多年以后","为无名将士点灯","张玉泉又回到台儿庄","lamp"],
    next:["paper","下一篇 · 1939年","从铁路转到滇缅公路","南洋来的司机和修理工","road"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-taier-"+style);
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
    function road(d,color){
      line(d,color,3,"none",{"stroke-dasharray":"6 3"});
    }
    function mark(x,y,color){
      dot(x,y,6,paper);dot(x,y,4,color);
    }
    function showPath(d,color){
      const stroke=line(d,color,3,"none",{pathLength:1,"stroke-dasharray":1});
      run(stroke,[{strokeDashoffset:1},{strokeDashoffset:0}],1300);
    }
    function house(x,y,s){
      group(x,y,s,()=>{
        rect(-18,-24,36,24,light,ink);
        line("M-24 -24L0 -38L24 -24Z",ink,2,jade);
        rect(-4,-15,9,15,ink);
        rect(8,-18,6,7,paper,ink);
      });
    }
    function train(x){
      const engine=group(x,94,1,()=>{
        rect(-12,-9,36,10,ink);rect(12,-20,13,13,jade,ink);
        rect(15,-18,7,6,paper);rect(-9,-16,6,9,ink);
        for(let i=0;i<3;i++)dot(-6+i*12,2,4,sand);
      });
      slide(engine,22,0,1460);
    }
    const motif=cards[state][4];
    line("M137 48V132","#c9b48e",1);
    switch(motif){
      case "bridge":case "rubble":
        svg(g,"image",{href:"assets/tour/sources/taier-"+motif+".webp",x:10,y:44,width:117,height:88,preserveAspectRatio:"xMidYMid meet"});break;
      case "dates":
        rect(17,66,47,52,paper,jade,4);rect(72,66,47,52,paper,red,4);
        for(const x of [40,95]){
          rect(x-23,66,47,8,x<50?jade:red);
          text(x,93,x<50?"四月":"五月");text(x,110,x<50?"台儿庄":"徐州");
        }break;
      case "north":case "south":case "between":case "vertical":case "cross":case "rail":case "pincer":case "fallen":
        road("M44 53V122","#775032");
        if(!["vertical","north","south"].includes(motif))road("M15 88H120","#275774");
        if(motif==="cross")showPath("M15 88H120",blue);
        if(motif==="vertical")showPath("M44 53V122",sand);
        mark(44,53,red);text(78,58,"济南");
        if(motif!=="north"){mark(44,122,red);text(78,127,"南京");}
        if(motif!=="north"&&motif!=="south"){
          mark(44,88,motif==="fallen"?red:jade);
          rect(61,77,34,21,paper);text(78,92,"徐州");
        }
        if(motif==="pincer"){
          showPath("M44 58V79L39 73M44 79L49 73",red);
          showPath("M44 117V97L39 103M44 97L49 103",red);
        }break;
      case "train":case "stopped":case "broken":
        road("M16 100H125",blue);text(69,64,"陇海铁路");
        if(motif!=="train"){
          rect(36,93,18,14,paper);line("M38 92L52 106M38 106L52 92",red,3.5);
        }
        if(motif!=="broken")train(motif==="train"?44:76);
        text(31,122,"西");text(104,122,"徐州");break;
      case "spur":case "join":
        road("M30 47V112",sand);road("M15 112H125",blue);
        showPath("M30 55L87 75V112",red);
        mark(30,55,ink);text(59,56,"临城");mark(30,112,jade);text(30,131,"徐州");
        mark(87,81,jade);text(68,96,"台儿庄");mark(87,112,ink);text(87,131,"赵墩");
        if(motif==="join")showPath("M82 112H38L43 107M38 112L43 117",jade);
        break;
      case "canal":case "boats":
        if(motif==="canal"){house(48,89,.7);house(86,89,.95);}
        else {
          for(let i=0;i<4;i++)line("M"+(21+24*i)+" 87l4 10h14l4 -10Z",ink,1.5,sand);
          line("M17 85H123M20 78H120M30 78v7m25 -7v7m25 -7v7m25 -7v7",ink,2);
          person(59,84);person(92,84,ink,.88);
        }
        for(let i=0;i<3;i++)slide(line("M23 "+(100+9*i)+"q23 5 46 0t47 0",blue,2),i%2?8:-8,0,1900);
        break;
      case "split":case "southbound":case "back":case "out":
        if(motif==="split"){text(35,61,"滕县");text(100,61,"莒县");showPath("M35 68V108L29 102M35 108L41 102",red);showPath("M100 68V108L94 102M100 108L106 102",red);text(100,127,"临沂");text(35,127,"临城");}
        else if(motif==="out"){
          text(92,56,"徐州");showPath("M90 63L34 109V98M34 109H46",jade);text(71,128,"豫皖交界");
        } else{
          text(69,58,"峄县一带");text(69,130,"台儿庄");
          showPath(motif==="back"?"M70 111V66L63 73M70 66L77 73":"M70 66V111L63 104M70 111L77 104",red);
        }break;
      case "gate":case "hold":case "relief":
        rect(38,84,60,30,light,ink);rect(52,67,32,17,sand,ink);
        line("M43 67L68 53L93 67Z",ink,1.5,jade);
        line("M60 114V103a8 8 0 0 1 16 0V114Z",ink,2,ink);
        for(let i=0;i<5;i++)rect(38+i*13,79,8,7,sand,ink);
        line("M15 115H123",ink);
        if(motif==="hold"||motif==="relief"){
          person(47,122,ink);
          slide(person(103,121,jade,1.24),motif==="relief"?17:0);
        }break;
      case "school":case "houses":case "neighbors":
        house(69,94,1.09);house(35,100,.74);house(104,100,.74);
        line("M18 101H119",sand);
        if(motif==="neighbors"){
          for(let i=0;i<3;i++)slide(person(38+i*27,126,i===1?ink:jade,.91),i===2?16:-16,0,1150,100*i);
        } else if(motif==="school")text(68,123,"昆明");break;

      case "files":case "papers":
        rect(34,57,62,72,light,ink);
        slide(group(42,49,1,()=>{
          rect(0,0,61,73,paper,ink);rect(9,11,18,4,red);
          for(let i=0;i<5;i++)line("M10 "+(25+i*8)+"h"+(i%2?34:42),ink,1.3);
        }),10,5);
        if(motif==="papers")slide(line("M23 96H84M23 102H71",red,3),24);break;
      case "rice":case "meal":
        line("M28 90Q69 58 110 90",sand,2,motif==="meal"?light:paper);
        if(motif==="meal")line("M41 85l10 -5 5 6m2 -4 10 -8 8 6m2 3 8 -3 6 6",paper,4);
        line("M25 89Q34 120 69 120T113 89Z",ink,2,jade);
        rect(57,118,24,5,ink);
        for(let i=0;i<3;i++)slide(line("M"+(51+i*17)+" 69q6 -5 0 -10t0 -10",sand,2),0,7,1750);
        break;
      case "pair":
        line("M16 120H123",sand);
        slide(group(24,115,1,()=>{
          person(16,0,red,1.22);person(85,0,jade,1.52);
          line("M7 -13H96",ink,3);line("M24 -14l7 -7h31l6 7Z",ink,1.3,light);dot(71,-19,5,ink);
          if(state==="feet")line("M14 -36V-58h17",red,1.4);
        }),-14,0,1800);
        if(state==="feet")text(84,62,"张玉泉");
        break;
      case "cloth":
        rect(31,65,77,55,light,ink,6);
        line("M52 65V55H86V65",ink,4);
        rect(62,75,13,35,paper);rect(51,86,35,13,paper);
        slide(rect(21,105,34,20,paper,blue,6),-7);dot(47,115,5,blue);break;
      case "patch":case "wall":
        rect(23,62,92,59,light,ink);
        line("M18 62L42 50L94 53L120 62Z",ink,1.6,jade);
        rect(30,79,26,42,"#736046",ink);line("M43 79V120",light);
        [[72,74],[89,84],[101,101],[68,112],[77,95],[105,72]].forEach(([x,y],i)=>{
          dot(x,y,3,ink);
          if(motif==="patch")run(dot(x,y,4.3,paper),[{opacity:0},{opacity:1}],320,i*155);
        });
        break;
      case "stone":case "lamp":
        line("M27 114V65Q42 51 57 65V114M65 114V65Q80 51 95 65V114",ink,1.6,"#c9c8b8");
        line("M18 115H116",jade,5);
        if(motif==="lamp"){
          rect(84,101,28,22,sand,ink,4);
          line("M79 102H117L108 96H88Z",ink,2,jade);
          run(line("M98 94Q85 90 100 71Q98 78 104 84Q108 94 98 94Z",red,1.7,"#ffc155"),[{opacity:0},{opacity:1}],1500);
        }break;
      case "road":
        line("M15 84L38 53L61 78L89 50L122 94H15Z",jade,1,"#c7d2b5");
        line("M85 70Q52 93 76 96T28 128",paper,8);
        slide(group(60,113,1,()=>{
          rect(0,-27,44,24,jade,ink);rect(-16,-17,16,14,sand,ink);
          dot(-6,0,5,ink);dot(33,0,5,ink);
        }),19,0,1800);break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourTaierzhuangStage={cards,draw};
})();
