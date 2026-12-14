(() => {
  "use strict";
  const cards={
    bridge:["paper","西湖 · 《湖上草》","雨中游断桥","野桥丹阁总通烟"],
    signature:["archive","《湖上草》所署姓名","柳隐如是","河东君也是她"],
    visit:["paper","1640年冬 · 常熟一带","乘小船来访","半野堂在常熟城内"],
    gift:["archive","《东山酬和集》· 柳如是赠诗","声名真似汉扶风","妙理玄规更不同"],
    reply:["archive","《东山酬和集》· 赠答","钱谦益用原韵回诗","柳如是赠诗 → 钱谦益次韵"],
    marriage:["paper","1641年夏 · 松江茸城","钱谦益与柳如是成婚","旧记写的是舟中成婚"],
    surrender:["paper","1645年 · 南京","弘光朝诸臣迎降","钱谦益后到北京任职"],
    separate:["archive","顾苓《河东君传》","钱谦益北上","柳如是仍留南京"],
    biography:["archive","近时传记 · 顾苓《河东君传》","柳如是劝钱谦益守节","传记交代了转述者"],
    anecdote:["memory","后出笔记 · 《扫轨闲谈》","水太凉是流传的说法","这一版把故事放在常熟尚湖"],
    compare:["paper","辨认两种文字中的地点","南京与常熟尚湖","陈寅恪指出时间与地点冲突"],
    arrest:["archive","黄毓祺案 · 清代官书与钱谦益自述","钱谦益赴南京受讯","被捕年月的记法有出入"],
    witness:["archive","钱谦益《和东坡西台诗韵》序","柳如是带病跟去","她愿上书替他承担罪责"],
    courier:["archive","1649年 · 瞿式耜奏疏","家仆胡科带信到桂林","路上的行程没有写下"],
    strategy:["archive","钱谦益给瞿式耜的信","以棋局比当时的局势","把办法分成轻重缓急"],
    fire:["memory","1650年 · 常熟绛云楼","藏书楼失火","苏州还著录有《绛云楼书目》抄本"],
    villa:["paper","常熟城东 · 白茆","芙蓉庄，也叫红豆山庄","两人后来住在这里"],
    funds:["archive","钱谦益《投笔集》诗注","柳如是出资助募","姚志卓所募队伍得到资助"],
    yao:["paper","长江口 · 崇明一带","姚志卓在攻崇明时死去","诗注未记财物交接地点"],
    campaign:["paper","1659年 · 长江之役","镇江被攻取","郑成功未能攻下南京"],
    collection:["archive","钱谦益 · 《投笔集》","以杜甫《秋兴》的韵作诗","写他所关注的战事"],
    poems:["archive","《投笔集》· 写柳如是","闺阁心悬海宇棋","钱谦益以棋局比海上时局"],
    family:["paper","1664年 · 钱谦益去世后","柳如是、女儿与赵管","三人被卷进家产纷争"],
    servants:["archive","赵管事后申诉","逼问管家张国贤的妻儿","索问家中银钱的下落"],
    demand:["archive","赵管所作《揭》","来人硬索三千两","还威胁将赵管夫妇赶出门"],
    will:["memory","柳如是 · 遗嘱","留下遗嘱后去世","女儿与赵管记下家难"],
    petition:["archive","钱氏家难 · 两份申诉","女儿、女婿各写一份","陈寅恪辑录有关文书"],
    divided:["paper","严熊重访芙蓉庄","庄园割了一半给别人","此行没有见到赵管"],
    bean:["memory","严熊诗题记 · 芙蓉庄","老仆张雍赠红豆","庄园已变，旧人还记得"],
    tomb:["memory","今日 · 常熟虞山烧香浜","河东君之墓","钱谦益与柳如是分别安葬"],
    survive:["archive","今天仍可读","《湖上草》《东山酬和集》","仍能看见她写诗与回诗"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-liu-rushi-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(layer,x,y,text,"tour-ql-"+style);
    const rect=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const point=(cx,cy,r,style)=>svg(layer,"circle",{cx,cy,r,class:"tour-ql-"+style});
    const reveal=(node,duration=720)=>move(node,[{opacity:.12},{opacity:1}],{duration,easing:"ease-out"});
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:920,easing:"ease-out"});
    }
    function page(x,y){
      ink(`M${x} ${y}h52v62h-52zm8 0v62`,"paper");
      trace(`M${x+16} ${y+16}h25m-25 10h25m-25 10h18m-18 10h21`);
    }
    function paired(left,right,note="",connected=false){
      reveal(rect(18,54,134,53,"warm"));
      reveal(rect(187,54,134,53,"water"),960);
      label(85,75,left[0],"heading");
      label(85,96,left[1]);
      label(254,75,right[0],"heading");
      label(254,96,right[1]);
      if(connected)trace("M155 80h29m-5-4 5 4-5 4","arrow");
      if(note)label(170,130,note);
    }
    if(state==="compare"){
      paired(["南京","顾苓的传记"],["常熟尚湖","后出笔记"],"池址无确证 · 两地分开标示");
      return;
    }
    if(state==="reply"){
      paired(["柳如是","赠诗"],["钱谦益","依同韵回诗"],"见《东山酬和集》",true);
      return;
    }
    if(state==="separate"){
      paired(["钱谦益","往北京任职"],["柳如是","留在南京"],"两人行止不同 · 据《河东君传》");
      return;
    }
    if(state==="family"){
      rect(111,48,118,28,"warm");
      label(170,67,"柳如是","heading");
      trace("M170 76v12H104v9m66-9h66v9","seam");
      reveal(rect(53,97,102,29,"paper"));
      reveal(rect(185,97,102,29,"water"),900);
      label(104,117,"女儿");
      label(236,117,"女婿赵管");
      return;
    }
    if(state==="bridge"){
      ink("M18 116q39-10 47 0t49 0","water");
      ink("M21 107q28-53 88 0h-16q-34-33-57 0z","sand");
      trace("M19 68l-4 9m17-6-4 10m24-14-4 10m22-7-4 10m25-17-4 10","arrow");
    }else if(state==="visit"||state==="marriage"||state==="campaign"){
      const ship=ink("M17 98h92l-22 18H36zm35 0V58l39 28H51","sand");
      move(ship,[{transform:"translateX(-6px)"},{transform:"translateX(3px)"}],{duration:1300,easing:"ease-in-out"});
      trace("M19 124q12-4 24 0t24 0t24 0","arrow");
    }else if(state==="strategy"){
      rect(31,57,68,68,"sand");
      trace("M45 62v56m13-56v56m13-56v56m13-56v56m-44-43h52m-52 13h52m-52 13h52m-52 13h52","seam");
      reveal(point(58,88,5,"warm"));
      reveal(point(71,101,5,"water"),980);
    }else if(state==="fire"){
      const shelf=ink("M22 128V58h88v70zm8-11h71m-71-19h71m-71-20h71","sand");
      move(shelf,[{opacity:1},{opacity:.28}],{duration:1100,easing:"ease-in-out"});
      trace("M35 70v7m6-7v7m22 7v12m8-12v12m20 3v14m-9-14v14");
    }else if(state==="funds"){
      ink("M32 123l6-35 18-18-7-11h33l-9 11 19 18 5 35z","warm");
      trace("M52 76h26m39 21h15m-6-5 6 5-6 5","arrow");
    }else if(state==="villa"||state==="divided"){
      rect(21,58,91,68,"sand");
      ink("M36 110V78h57v32zm-7-30 34-19 37 19");
      if(state==="divided"){
        reveal(rect(65,62,42,60,"water"));
        trace("M64 63v65","seam");
      }
    }else if(state==="tomb"){
      ink("M28 125h79v-8H28zm12-8V63l27-10 27 10v54z","sand");
      trace("M67 66v38m-9-36v30m18-30v30","seam");
    }else if(state==="bean"){
      trace("M21 113q33-4 81-52m-51 42-7-27m25 16 28-4","arrow");
      for(const [x,y] of [[51,105],[73,92],[87,88]])reveal(point(x,y,6,"warm"));
    }else if(state==="petition"||state==="survive"){
      page(23,54);
      page(59,64);
    }else{
      page(40,54);
    }
    label(225,80,title,title.length>12?"label":"heading");
    label(225,112,detail);
  }

  window.tourLiuRushiStage={cards,draw};
})();
