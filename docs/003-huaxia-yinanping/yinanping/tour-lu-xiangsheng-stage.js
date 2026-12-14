(() => {
  "use strict";
  const cards={
    wall:["archive","1638年 · 密云以东","墙子岭失守，吴阿衡战死","青山口是另一路入塞处"],
    split:["paper","京师 · 朝廷分督","援京各镇，分属两路","看调兵分别听谁"],
    twoCommands:["paper","《明史》· 援军分督","两个主官 · 两套调兵指令","后来两营分驻巨鹿、鸡泽"],
    rations:["paper","《明史》· 保定南下以后","供饷停止，王朴所部离开","留下的兵继续南行"],
    elders:["paper","《明史》· 畿南父老叩营门","乡亲来劝他另募乡兵","营地点位未详"],
    grain:["paper","《明史》· 乡亲从家里带来","把家中的粟米送给军中","送粮的人没有留下姓名"],
    dates:["paper","《明史》· 百姓送粮","有人带来一升枣","嘱咐煮来作军粮"],
    distance:["paper","《明史》· 两军驻地","五十里以内 · 古书记载的约数","鸡泽军营和贾庄营地均取区域约位"],
    unanswered:["archive","《明史》· 杨廷麟求援","求援后，史书只记「不应」","高起潜当时如何决定，传记未详"],
    waiting:["paper","巨鹿与鸡泽 · 两地对读","贾庄没等到援军","鸡泽的关宁兵未接应"],
    formation:["paper","《明史》· 蒿水桥交战","卢象升领中军 · 两侧各有总兵","三部仅示相对位置"],
    surrounded:["paper","《明史》· 次日被围","清军骑兵围住卢象升所部","阵位和数量为示意"],
    exhausted:["paper","《明史》· 从早晨战到下午","炮药和箭矢耗尽","史书未详各营耗尽的先后"],
    fell:["memory","《明史》· 蒿水桥战死","卢象升、杨陆凯、顾显","杨陆凯是管马的人，顾显是随从"],
    survivors:["memory","《明史》· 突围与阵亡","虎大威、杨国柱突围","许多将士没能离开战场"],
    clothing:["archive","《明史》· 战后查验","仍穿麻衣，戴白网巾","衣着按文字记录简绘"],
    recognition:["archive","原声 · 《明史·卢象升传》"],
    report:["archive","《明史稿》· 顺德知府核报","于颖把查验结果报上去","然后才等到装殓"],
    burialWait:["archive","战死到装殓 · 两书记时不同","《明史》记八十日","《明史稿》作逾两月"],
    wife:["paper","史传所载 · 战后次年","妻王氏第一次向朝廷请恤","文书为动作示意"],
    brothers:["paper","史传所载 · 再过一年","卢家弟弟再次请恤","朝廷起初没有准许"],
    versions:["archive","请恤人的姓名有异载","《明史》作象晋、象观","《明史稿》作象云"],
    granted:["archive","史传所载 · 后获追赠","准予赐祭、安葬","追赠太子少师、兵部尚书"],
    title:["archive","南明 · 福王时","谥「忠烈」，建祠奉祀","宜兴现存祠堂为后世所建"],
    shrine:["memory","宜兴东珠巷 · 卢忠肃公祠","东厢紫砂群像","据《无锡文博》记载"],
    remember:["memory","史书与今天的祠堂","有人带粮，有人留在战场","无名乡人和士卒的行动仍可读到"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-lu-state":state});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const group=(subject)=>svg(layer,"g",{"data-subject":subject});
    const label=(x,y,value)=>words(layer,x,y,value,"tour-ql-label");
    const motion=(node,frames,duration=680)=>move(node,frames,{duration,easing:"ease-out"});
    const offset=(node,x,y)=>motion(node,[{transform:`translate(${x}px,${y}px)`},{transform:"none"}]);
    function line(d,style="arrow",parent=layer){
      const route=ink(d,style,parent);
      route.setAttribute("pathLength","1");
      motion(route,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],1050);
    }
    function block(x,y,width,value,style="paper"){
      svg(layer,"rect",{x,y,width,height:24,rx:4,class:"tour-ql-"+style});
      label(x+width/2,y+16,value);
    }
    function sheet(x,y,subject){
      const paper=group(subject);
      ink(`M${x} ${y}h54v47h-54z`,"paper",paper);
      ink(`M${x+9} ${y+13}h35m-35 7h35m-35 7h30m-30 7h23`,"ink",paper);
      return paper;
    }
    function flag(x,y,style="land"){
      ink(`M${x} ${y}v23m0-23 24 5-24 7`,style);
    }
    const bowl=(x,y,value)=>{
      ink(`M${x} ${y}h62l-12 21h-37zm3 0q28-13 55 0`,"sand");
      label(x+31,y+37,value);
    };
    const outline=()=>ink("M134 68q35 7 72 0l34 30-14 11-24-19v42h-65V89l-24 20-13-11z","cloth");

    if(showingQuote){
      words(layer,53,96,text,"tour-liang-quote");
      label(170,132,"无名士卒认出卢象升");
      label(170,155,"蒿水桥一带 · 据传记");
      return;
    }

    if(state==="wall"){
      ink("M25 110 51 75l22 12 25-26 29 49m83 0 29-28 19 11 29-25 35 42","arrow");
      ink("M88 94v-9h12v9h13v-9h12v9h18v-9h13v9h17v-9h13v9h15v-9h13v9h13v-9h13v9v24H88z","sand");
      line("M178 62v65m-7-8 7 8 7-8");
      label(175,143,"墙子岭 · 关外往关内");
    }else if(state==="split" || state==="twoCommands"){
      block(125,47,90,"明廷分督","warm");
      line("M170 71v10h-85v12m85-12h86v12");
      block(22,95,127,"卢象升","land");
      block(192,95,127,"高起潜","water");
      label(86,138,"宣府 · 大同 · 山西");
      label(256,138,"山海关 · 宁远");
    }else if(["rations","elders","grain","dates"].includes(state)){
      if(state==="rations"){
        bowl(37,88,"原有供饷");
        ink("M112 97h41m-9-8 10 17m9-17-10 17","seam");
        block(186,78,124,"供饷已停","warm");
        label(249,125,"余部仍南行");
      }else{
        ink("M205 128V83h87v45m-93-46h100l-13-11h-69zm31 46v-21h31v21","sand");
        label(249,143,"营门");
        if(state==="elders"){
          flag(57,82);
          label(79,143,"父老来劝");
        }else{
          bowl(35,95,state==="dates"?"枣":"粟米");
          if(state==="dates"){
            [54,65,77].forEach((cx,i)=>svg(layer,"ellipse",{cx,cy:89-i%2*4,rx:6,ry:4,class:"tour-ql-warm"}));
          }
        }
        line("M111 105h70m-8-7 8 7-8 7");
      }
    }else if(["distance","unanswered","waiting"].includes(state)){
      block(24,52,112,"贾庄 · 卢部","land");
      block(201,52,115,"鸡泽 · 关宁兵","water");
      ink("M79 78v48m179-48v48","seam");
      if(state==="distance"){
        line("M79 99h179m-178-7v15m178-15v15");
        label(169,133,"约五十里以内");
      }else{
        line("M79 90h178m-8-7 8 7-8 7");
        label(168,86,"杨廷麟求援");
        ink("M258 123H150","seam");
        ink("M143 116l14 14m-14 0 14-14");
        label(221,143,"没有应援");
      }
    }else if(["formation","surrounded","exhausted","fell","survivors"].includes(state)){
      if(state==="formation" || state==="surrounded"){
        if(state==="surrounded"){
          const ring=svg(layer,"ellipse",{cx:170,cy:98,rx:148,ry:36,class:"tour-ql-seam"});
          ring.style.transformOrigin="170px 98px";
          motion(ring,[{transform:"scale(1.15)",opacity:.3},{transform:"none",opacity:1}],1000);
          label(170,53,"清军骑兵包围");
        }
        block(34,87,83,"虎大威","land");
        block(124,87,92,"卢象升","warm");
        block(225,87,82,"杨国柱","land");
      }else if(state==="exhausted"){
        block(36,79,112,"火药用尽","warm");
        block(192,79,112,"箭矢耗尽","warm");
        ink("M90 110v14m156-14v14","seam");
        label(170,139,"从早晨战到下午");
      }else if(state==="fell"){
        block(27,88,87,"卢象升","warm");
        block(126,88,87,"杨陆凯","sand");
        block(225,88,87,"顾显","sand");
        label(170,139,"三人战死 · 其余死者数未详");
      }else{
        block(118,86,104,"未脱围将士","warm");
        line("M112 99H32m9-6-9 6 9 6");
        line("M230 99h80m-9-6 9 6-9 6");
        label(67,124,"虎大威");
        label(273,124,"杨国柱");
        label(170,141,"箭头只示突围，实际去向不详");
      }
    }else if(state==="clothing"){
      outline();
      ink("M149 62q2-26 39-12l5 12z","paper");
      ink("M146 53h-26m73 10 32 12","seam");
      label(97,55,"白网巾");
      label(244,82,"麻衣");
    }else if(state==="shrine" || state==="remember"){
      ink("M27 126V80l43-20 43 20v46m-89 0h91m-67-1v-30h44v30","sand");
      line("M128 100h11");
      for(const [x,style] of [[173,"cloth"],[230,"robe"],[287,"cloth"]]){
        svg(layer,"circle",{cx:x,cy:78,r:8,class:"tour-ql-"+style});
        ink(`M${x-10} 87h20l7 33h-34z`,style);
      }
      label(72,145,"宜兴东珠巷");
      label(233,145,"人物群像示意");
    }else if(state==="versions" || state==="burialWait"){
      block(26,65,132,"《明史》","paper");
      block(182,65,132,"《明史稿》","paper");
      label(90,114,state==="versions"?"象晋、象观":"八十日");
      label(248,114,state==="versions"?"象云":"逾两月");
    }else{
      const names={
        report:["顺德府核报","送达朝廷"],wife:["妻王氏","第一次请恤"],
        brothers:["卢家弟弟","再请 · 起初未准"],granted:["廷臣再请","追赠与祭葬"],
        title:["南明福王时","谥忠烈 · 立祠"],
      };
      sheet(54,66,"petition");
      offset(sheet(224,66,"decision"),12,-5);
      line("M119 89h91m-8-6 8 6-8 6");
      label(82,139,names[state][0]);
      label(249,139,names[state][1]);
    }
    words(layer,17,163,title,"tour-ql-title");
    words(layer,17,180,detail,"tour-ql-caption");
  }
  window.tourLuXiangshengStage={cards,draw};
})();
