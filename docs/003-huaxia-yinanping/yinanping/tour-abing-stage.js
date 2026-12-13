(() => {
  const cards={
    letter:["paper","上一回 · 重庆","一封留给家人的信","","letter"],
    opening:["paper","1950年 · 太湖边的无锡","有人带录音机来找阿炳","","reels"],
    street:["paper","无锡旧城 · 雷尊殿","华彦钧在此学乐、做道士","后来在街头拉琴卖艺","erhu"],
    bridge:["paper","城南 · 古运河","清名桥","地方志记他曾在桥边拉琴","bridge"],
    spring:["paper","城西 · 惠山泉","天下第二泉","曲名用到「二泉」；录音在城区","spring"],
    "erhu-loan":["paper","据黎松寿回忆","黎松寿借来一把二胡","向中兴乐器店借，店址未详","loanErhu"],
    "pipa-loan":["paper","据黎松寿回忆","曹安和借出自己的琵琶","两把乐器都先送到阿炳手里","loanPipa"],
    practice:["paper","借琴之后","等几天，先把手练熟","阿炳已有些日子没常拉琴","erhu"],
    listener:["paper","1950年9月 · 无锡","董催弟等人在场","录音房间的回忆有出入","people"],
    record:["paper","钢丝录音机 · 原理示意","演奏时，一卷细钢丝走过磁头","声音被记在钢丝上","record"],
    playback:["paper","在场人口述","重放时，阿炳听出自己的琴声","图示重放过程","playback"],
    "erhu-tracks":["paper","二胡 · 三首","二泉映月","听松|寒春风曲","erhuList"],
    "pipa-tracks":["paper","琵琶 · 三首","大浪淘沙","龙船|昭君出塞","pipaList"],
    appointment:["paper","1950年9月之后","原还想再录一次","他说还有许多曲子没有奏","reels"],
    "six-remain":["paper","1950年冬 · 无锡","阿炳去世，再录未成","留下了已经录好的六首","reels"],
    records:["paper","1951年 · 唱片","四首先出了唱片","从钢丝录音到能传播的唱片","recordDisc"],
    score:["paper","1952年 · 万叶书店","《瞎子阿炳曲集》出版","杨荫浏、曹安和、储师竹合编","score"],
    digital:["paper","中国艺术研究院艺术与文献馆","原钢丝带转成数字录音","六首均可在馆藏页收听","digital"],
    home:["paper","今日 · 无锡旧城","阿炳故居","原雷尊殿，今址可寻访","home"],
    listen:["paper","中国艺术研究院艺术与文献馆","馆藏可听阿炳原声","打开本幕的馆藏出处即可收听","digital"],
    next:["paper","下一篇 · 太平洋彼岸","钱学森在加州准备回国","下一篇可查看地图外的地点","west"],
  };

  function draw({panel,state,title,detail,svg,move}){
    const ink="#243e36", bronze="#93744e", tea="#e5ce9f", paper="#fff8e6",
      brick="#9a5038", blue="#527783", moss="#638471";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const outline=(target,d,stroke=ink,fill="none",width=1.7)=>svg(target,"path",{
      d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const path=(d,stroke,fill,width)=>outline(g,d,stroke,fill,width);
    const rect=(x,y,w,h,fill=paper,stroke=bronze,rx=2)=>svg(g,"rect",{x,y,width:w,height:h,fill,stroke,rx});
    const circle=(target,cx,cy,r,fill=tea,stroke=ink)=>svg(target,"circle",{cx,cy,r,fill,stroke});
    const label=(x,y,value,style="detail")=>{
      const node=svg(g,"text",{x,y,class:"tour-abing-"+style}); node.textContent=value; return node;
    };
    const fade=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:390,fill:"both"});
    const marks="M103 107l7 0 5-13 6 26 6-32 6 21h9l5-10 6 15 5-6h10l5-18 6 34 6-24 6 7h12";
    function line(node,length,delay=0){
      move(node,[{strokeDasharray:`0 ${length}`},{strokeDasharray:`${length} 0`}],{delay,duration:1230,fill:"both"});
    }
    function instrument(parent,kind,x,y,scale=1){
      const glyph=svg(parent,"g",{transform:`translate(${x} ${y}) scale(${scale})`});
      if(kind==="erhu"){
        outline(glyph,"M24 10V67m-8-48h13m-13 7h13m-9-15v48m2-46v51",ink,"none",2.3);
        outline(glyph,"M11 59L30 59 36 69 29 77 12 75 7 67Z",bronze,tea);
        const bow=svg(glyph,"g",{});
        outline(bow,"M1 54Q24 49 55 49m-54 5l54-3",brick,"none",1.55);
        move(bow,[{transform:"translateX(-3px)"},{transform:"translateX(6px)"},{transform:"translateX(-3px)"}],
          {duration:1700,iterations:2,easing:"ease-in-out"});
      }else{
        outline(glyph,"M26 7l9 1-1 27q0 7 8 14 11 14 6 23-5 11-19 11T10 76q-7-9 1-24 10-10 11-16l1-25Z",bronze,tea);
        outline(glyph,"M24 13l-7-2m7 10-8-1m18-6 7-3m-7 11 7-2m-17 20h11m-14 7h17m-20 7h21m-20 15h21",ink,"none",1);
        outline(glyph,"M26 11v59m3-56v56m3-57v57",brick,"none",.7);
      }
      return glyph;
    }
    function spool(x,y,clockwise,active){
      const outer=svg(g,"g",{transform:`translate(${x} ${y})`});
      const wheel=svg(outer,"g",{});
      circle(wheel,0,0,18,tea); circle(wheel,0,0,14,paper,bronze);
      for(const angle of [0,120,240]){
        const hole=svg(wheel,"g",{transform:`rotate(${angle})`});
        circle(hole,0,-8,3.3,bronze,"none");
      }
      circle(wheel,0,0,2,ink);
      if(active)move(wheel,[{transform:"rotate(0turn)"},{transform:`rotate(${clockwise?"":"-"}2turn)`}],
        {duration:3750,iterations:2,easing:"linear"});
    }
    function recorder(active,sound){
      rect(20,56,134,77,tea,bronze,5);
      rect(25,61,124,66,paper,bronze,4);
      spool(54,86,true,active); spool(120,86,true,active);
      const wire=path("M54 104h66",brick,"none",1.8);
      if(active)move(wire,[{strokeDashoffset:33},{strokeDashoffset:0}],
        {duration:1450,iterations:2,easing:"linear"});
      if(active)wire.setAttribute("stroke-dasharray","7 4");
      rect(82,100,10,8,ink,ink,1);
      path("M27 118h40m5 0h5m29 0h34",bronze);
      if(sound){
        const wave=path(marks,blue,"none",1.7);
        wave.setAttribute("transform","translate(75 -1)");
        line(wave,245,120);
        label(174,132,"重放","soft");
      } else label(171,115,"钢丝通过磁头","soft");
    }
    if(state==="home"){
      fade(rect(30,85,84,44,tea,bronze));
      path("M19 90q30-9 53-34 26 23 53 34Z",bronze,moss);
      rect(62,101,22,28,ink,bronze);
      path("M22 130h103m-87-35v33m65-33v33",bronze);
      label(134,77,title,"title");
      label(134,102,detail);
      label(134,126,"小图为示意 · 详情见史料与地望","credit");
      return;
    }
    switch(state){
      case "record":
      case "playback":
        recorder(true,state==="playback");
        label(173,72,state==="record"?"琴声录进钢丝":"再一次听见琴声","title");
        label(20,145,state==="record"?"磁记录原理 · 示意":"按在场人回忆 · 图示无音效","credit");
        return;
      case "erhu-tracks":
      case "pipa-tracks": {
        instrument(g,state==="erhu-tracks"?"erhu":"pipa",20,48,1.22);
        [title,...detail.split("|")].forEach((name,i)=>{
          const y=51+i*34;
          fade(rect(107,y,214,26,paper,bronze),i*240);
          fade(label(120,y+18,String(i+1).padStart(2,"0"),"count"),i*240);
          fade(label(154,y+19,name,"title"),i*240);
        });
        label(108,158,"按馆藏曲名列示 · 未排录制次序","credit");
        return;
      }
      case "erhu-loan":
      case "pipa-loan": {
        const group=svg(g,"g",{});
        instrument(group,state==="erhu-loan"?"erhu":"pipa",28,44);
        path("M19 126h95m-8-5 8 5-8 5",blue);
        move(group,[{transform:"translateX(-12px)",opacity:.3},{transform:"translateX(24px)",opacity:1}],
          {duration:1180,easing:"ease-out",fill:"both"});
        break;
      }
      case "street":
      case "practice":
        instrument(g,"erhu",29,45,1.07); break;
      case "letter":
        rect(24,58,84,55,paper,bronze);
        path("M24 64l42 27 42-27m-84 46l26-26m58 26L82 84",bronze);
        break;
      case "bridge":
        path("M16 114l19-27 10-3 28-12 27 12 20 30m-74 0q12-33 26-33t28 33",bronze,"none",2.2);
        line(path("M25 122q8-5 16 0t16 0t16 0t16 0t16 0",blue),116);
        break;
      case "spring":
        path("M16 109l31-38 13 17 25-34 32 55",moss);
        for(const y of [106,115,124])line(path(`M31 ${y}q10-6 20 0t20 0t20 0t20 0`,blue),110,y-100);
        break;
      case "people":
        for(const [i,x] of [34,65,96].entries()){
          fade(circle(g,x,69,7,i===1?brick:tea),i*190);
          fade(path(`M${x-12} 111q1-32 12-31 11 0 12 31Z`,ink,i===1?brick:moss),i*190);
        }
        break;
      case "score":
        rect(18,51,98,83,paper,bronze);
        path("M65 53v79m-35-60h25m-25 9h25m-25 9h25m-25 9h25m-25 9h25m20-36h23m-23 9h23m-23 9h23m-23 9h23m-23 9h23",bronze,"none",1);
        label(134,58,title,"title");
        label(134,90,detail);
        label(134,114,"谱页示意", "credit");
        return;
      case "recordDisc":
        circle(g,61,85,34,ink,bronze);
        circle(g,61,85,27,"none",moss); circle(g,61,85,22,"none",moss);
        circle(g,61,85,10,tea,bronze); circle(g,61,85,3,brick);
        break;
      case "digital":
        circle(g,53,85,19,paper,bronze);
        path("M61 85l-12-7v14Z",ink,brick,1);
        line(path("M80 84h28m-6-4 6 4-6 4",blue),37);
        break;
      case "west":
        path("M23 78q16 17 42 19t52-15m-8-3 8 3-4 8",blue);
        label(18,63,"无锡","soft"); label(91,115,"加州","soft");
        break;
      default:
        spool(39,85,true,false); spool(90,85,true,false);
        line(path("M39 103h51",brick),69);
    }
    label(134,78,title,"title");
    label(134,103,detail);
  }

  window.tourAbingStage={cards,draw};
})();
