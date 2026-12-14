(() => {
  "use strict";

  const cards={
    northward:["journey","明 · 翰林院在京师","徐光启由上海县入京任官","北上方向在下一幕标出"],
    terms:["book","《几何原本》卷一 · 界说","先给点、线等名称下定义","再用定义推论图形"],
    dictate:["book","京师 · 两人共译","利玛窦讲解拉丁文","徐光启对照图形写成中文"],
    draft:["book","京师 · 写成中文","把口头讲解写成读得懂的句子","图形与推理随译稿一同核对"],
    review:["book","京师 · 对读","来回比对原文、译稿和图形","读者可以沿着图逐步验证"],
    baseline:["geometry","《几何原本》卷一第一题","先取一条已经给定的线段","甲、乙是线段两端"],
    arcs:["geometry","《几何原本》卷一第一题","以甲、乙为圆心，各画一道圆弧","两道弧的半径都等于甲乙"],
    meeting:["geometry","《几何原本》卷一第一题","把圆弧的交点记作丙","这里取原书两交点中上方的一点"],
    triangle:["geometry","《几何原本》卷一第一题","从丙分别连到甲和乙","两条新线都等于各自所作圆的半径"],
    proof:["geometry","《几何原本》卷一第一题","甲乙、甲丙、乙丙等长","两圆的半径都是同一条甲乙线段"],
    printed:["book","万历三十五年 · 1607年","《几何原本》前六卷刊行","图形、作法和论证印在同一部书里"],
    famine:["farm","松江府上海县 · 试种","缺粮时，甘薯可以补口粮","徐光启记录并试种当时已有的作物"],
    root:["farm","《甘薯疏》· 藤节生根","藤节贴地可以生根","剖面图为种植原理示意"],
    cut:["farm","《甘薯疏》· 剪藤再栽","取下藤段，接着栽种","着地的藤节可以长出新根"],
    save:["farm","《甘薯疏》· 留种","把种苗留到下一季","备荒还要想办法让来年有苗可种"],
    sentDraft:["book","《题几何原本再校本》","利玛窦曾寄来校正稿","题记把寄稿和后来再校分开记"],
    absence:["book","1610年 · 利玛窦去世","徐光启北上，老师已经去世","留存的书中有利玛窦的校改手迹"],
    corrections:["book","《题几何原本再校本》","一本留下亲手修改的字","校记按版本关系示意"],
    quote:["book","徐光启《题几何原本再校本》"],
    secondEdition:["book","1611年 · 再校","徐光启和利玛窦的同伴重读补订","原题记写明再校经过"],
    unfinished:["book","《题几何原本再校本》· 余卷待译","后面的卷册还等人接手","清代才由李善兰、伟烈亚力续译"],
    eclipse:["sky","1629年 · 崇祯二年日食","月亮经过太阳前面，遮住日面","示意遮掩过程 · 不还原地点、时刻或食分"],
    compare:["sky","1629年 · 京师与南京","把两种预报和实际观测放在一起","旧法失准，西法推算更近观测"],
    office:["sky","1629年 · 京师历局","奉命开局，徐光启督修","请熟悉历算的人参与协修"],
    observe:["sky","历局 · 测量和计算","把计算结果与实际观测核对","差异用来检查、修订历法"],
    died:["sky","1633年 · 修历期间","徐光启病逝","他没等到新历施行"],
    li:["sky","徐光启身后 · 历局继续","李天经接手督修","与历局同事续做《崇祯历书》"],
    farmBook:["book","农书遗稿 · 徐光启","搜集农书，也写试种、水利和备荒","留下的大稿由后人接着整理"],
    chen:["book","1639年 · 徐光启身后","陈子龙等人整理《农政全书》付刻","这部农书的定稿出自师生两代"],
    continued:["book","清代 · 算书的后九卷","李善兰、伟烈亚力续译","前六卷与后九卷后来合印"],
    memorial:["memory","今日 · 上海光启公园","徐光启墓和纪念馆","上海市徐汇区南丹路17号"],
  };
  const pairs={
    northward:["上海县","北上京师"],terms:["点、线等术语","依定义推论"],
    dictate:["拉丁文讲解","读图理解"],draft:["边听边看图","写成中文"],review:["译稿和原文","来回核对"],
    sentDraft:["利玛窦校正稿","寄给徐光启"],absence:["回到京师","只见旧稿"],corrections:["留下的书","手改校记"],
    secondEdition:["对读旧稿","编成再校本"],office:["历法推算","京师历局"],
    died:["1633年 · 病逝","修历未竟"],li:["徐光启督修","李天经接续"],
    farmBook:["前人农书","试种札记"],chen:["徐光启遗稿","陈子龙等整理"],
    continued:["明 · 前六卷","清 · 后九卷"],printed:["1607年","前六卷刊刻"],unfinished:["前六卷","余卷待译"],
  };
  const geometry=["baseline","arcs","meeting","triangle","proof"];
  const growing=["famine","root","cut","save"];

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-xu-guangqi-state":state});
    const drawPath=(d,kind="ink",into=art)=>path(into,d,"tour-xu-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-xu-label");
    const appear=(node,x=0,y=6,duration=740)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    const trace=(node,duration=940,delay=0)=>{
      node.setAttribute("pathLength","1");
      move(node,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration,delay,easing:"ease-out"});
    };
    function file(x,y,name,mark){
      const position=svg(art,"g",{transform:`translate(${x} ${y})`});
      const g=svg(position,"g",{"data-volume":name});
      drawPath("M0 0h110v53H0zM9 1v50m9-38h79m-79 13h79m-79 13h79","paper",g);
      if(mark)drawPath("M19 16l23 9m3 13 19-6m17-17 13-6","revision",g);
      label(55,72,name,g);
      return g;
    }
    function tag(x,y,width,value,into=art){
      svg(into,"rect",{x,y,width,height:25,rx:3,class:"tour-xu-paper"});
      label(x+width/2,y+17,value,into);
    }

    if(showingQuote){
      drawPath("M17 48q151-6 306 0v87q-156-6-306 0z","paper");
      const cut=text.indexOf("，")+1;
      words(art,170,82,text.slice(0,cut),"tour-xu-quote");
      words(art,170,113,text.slice(cut),"tour-xu-quote");
      appear(art);
      words(panel,17,171,"追忆两人一起读书、校稿的日子","tour-xu-caption");
      return;
    }

    if(geometry.includes(state)){
      const step=geometry.indexOf(state);
      const figure=svg(art,"g",{"data-construction":state});
      const top=112-Math.sqrt(72*72-36*36);
      const baseline=drawPath("M98 112h72","measure",figure);
      if(step===0)trace(baseline);
      if(step>0){
        const first=drawPath("M26 112a72 72 0 0 1 144 0","arc",figure);
        const second=drawPath("M98 112a72 72 0 0 1 144 0","arc2",figure);
        if(step===1){
          trace(first,1000);
          trace(second,1000,220);
        }
      }
      if(step>=3){
        const sides=drawPath(`M98 112L134 ${top} 170 112`,"measure",figure);
        if(step===3)trace(sides,1050);
      }
      if(step>=4){
        const mid=(112+top)/2;
        drawPath(`M134 107v10M111 ${mid-3}l10 6M147 ${mid+3}l10-6`,"equal",figure);
        tag(239,76,82,"三边等长",figure);
      }
      for(const [name,cx,cy] of [["甲",98,112],["乙",170,112],...(step>=2?[["丙",134,top]]:[])]){
        const point=svg(figure,"circle",{cx,cy,r:3.4,class:"tour-xu-dot","data-geometry-point":name});
        label(cx,name==="丙"?cy-8:cy+19,name,figure);
        if(step===2&&name==="丙")appear(point,0,0,620);
      }
    } else if(growing.includes(state)){
      drawPath("M22 88q35-4 72 0t83 0 72 0 68 0v41H22z","soil");
      const stem=drawPath("M28 86q21-20 48-8t76 3q35-14 67 0t76-6","vine");
      drawPath("M76 78q-4-22-24-25 1 16 24 25zm76 3q3-25 26-30-1 16-26 30zm67 0q-4-23-27-27 3 15 27 27z","leaf");
      if(state==="famine"){
        appear(stem,0,0);
        drawPath("M100 97q-13 9-12 22 20 9 30-7 1-14-18-15zM258 97q-12 6-13 19 17 13 33-5 6-12-20-14z","tuber");
      } else {
        const roots=drawPath("M76 81q-4 18-18 34m15-22 9 20m70-28q2 19 13 37m-13-24-10 14m77-27q-5 19 5 37m-6-27-13 17","root");
        roots.setAttribute("data-vine-roots","");
        if(state==="root")trace(roots,1350);
        if(state==="cut"){
          drawPath("M181 68l7 22","revision");
          const cutting=drawPath("M230 72q20-9 45 1","cutting");
          cutting.setAttribute("data-transplant","");
          move(cutting,[{transform:"translate(-33px,-13px)"},{transform:"translate(0,15px)"}],{duration:1250,easing:"ease-in-out"});
        }
        if(state==="save")appear(tagBox("留下种苗"),0,0);
      }
    } else if(state==="eclipse"){
      const diagram=svg(art,"g",{"data-eclipse":"schematic"});
      svg(diagram,"circle",{cx:148,cy:85,r:34,class:"tour-xu-sun"});
      const moon=svg(diagram,"circle",{cx:76,cy:72,r:25,class:"tour-xu-moon","data-moving-moon":""});
      move(moon,[{transform:"translateX(0px)"},{transform:"translateX(74px)",offset:.64},{transform:"translateX(110px)"}],
        {duration:2400,easing:"ease-in-out"});
      label(147,133,"太阳");
      label(256,83,"月亮向右经过");
      drawPath("M217 99h80l-8-4m8 4-8 4","revision",diagram);
    } else if(state==="compare"||state==="observe"){
      for(const [index,word] of ["推算","观测","核对"].entries()){
        tag(18+index*104,65,93,word);
        if(index<2)drawPath(`M${112+index*104} 77h8`,"revision");
      }
      label(169,122,state==="compare"?"旧法时刻有差 · 西法更接近":"计算结果与观测记录对照");
    } else if(state==="memorial"){
      drawPath("M59 118h52v-10l24-27 13 3 15-15 15 15 17-5 23 28v11h63","land");
      drawPath("M151 116V77q16-17 33 0v39z","stone");
      tag(222,49,89,"光启公园");
    } else {
      const [first,second]=pairs[state];
      file(22,49,first,state==="corrections");
      drawPath("M147 77h47l-8-5m8 5-8 5","revision");
      appear(file(208,49,second,state==="corrections"||state==="review"),10,0,980);
    }
    words(panel,17,154,title,"tour-xu-title");
    words(panel,17,176,detail,"tour-xu-caption");

    function tagBox(value){
      const g=svg(art,"g",{});
      tag(222,49,90,value,g);
      return g;
    }
  }

  window.tourXuGuangqiStage={cards,draw};
})();
