(() => {
  "use strict";
  const cards={
    guard:["paper","徐乾学《纳兰君墓志铭》","纳兰性德，字容若","进士 · 康熙朝侍卫"],
    earlyBooks:["archive","纳兰生前的词集","《侧帽集》","后来称《饮水集》"],
    inscription:["archive","叶舒崇所撰 · 卢氏墓志","卢兴祖之女","墓志仅以卢氏相称"],
    household:["archive","卢氏墓志 · 家里的人","十八岁嫁给纳兰","墓志记生一子，名海亮"],
    death:["memory","卢氏墓志 · 记去世","1677年 · 农历五月三十","年二十一 · 病因未详"],
    grieving:["archive","卢氏墓志 · 记纳兰的悼念","悼亡之吟不少","原话出自叶舒崇"],
    dreamDate:["archive","《沁园春》词序 · 记梦","丁巳重阳前三日","1677年秋 · 作词地点未详"],
    dreamHands:["memory","《沁园春》词序 · 梦中所见","澹妆素服","执手哽咽"],
    dreamMoon:["memory","《沁园春》词序 · 梦中话","衔恨愿为天上月","年年犹得向郎圆"],
    sunset:["memory","《沁园春》正文 · 写回忆","雕阑曲处，同倚斜阳","词中回忆 · 具体地点未详"],
    awake:["archive","《沁园春》正文 · 梦醒","梦好难留","诗残莫续"],
    burialDate:["archive","卢氏墓志 · 记安葬","1678年 · 农历七月二十八","玉河皂荚屯祖茔"],
    anniversary:["paper","《金缕曲》题目 · 亡妇忌日","农历五月三十","从墓志的日期，读到词里的忌日"],
    jinluTitle:["archive","《金缕曲》· 纳兰性德","亡妇忌日有感","词的写作地点未详"],
    jinlu:["archive","《金缕曲·亡妇忌日有感》",undefined,""],
    steps:["memory","《金缕曲》· 词中所写","滴空阶，寒更雨歇","雨停了，台阶仍是空的"],
    threeYears:["archive","《金缕曲》· 从雨声写到梦","三载悠悠","魂梦杳"],
    imaginedLetter:["memory","《金缕曲》· 设想托信","重泉若有双鱼寄","词里的设想"],
    ash:["memory","《金缕曲》· 收尾","清泪尽","纸灰起"],
    collect:["archive","徐乾学《通志堂集序》","明珠、秦松龄、顾贞观","所藏文字交给徐乾学"],
    tongzhi:["archive","1691年 · 康熙刻本","《通志堂集》","徐乾学编刻 · 集中有词"],
    handwritten:["archive","张纯修《饮水诗词集序》","顾贞观交稿","张纯修在扬州付刻"],
    editions:["archive","1691年 · 两种刻本","《通志堂集》","《饮水诗词集》"],
    reprints:["archive","道光年间 · 汪元治刊印","《纳兰词》","后来还有重刻与整理"],
    together:["paper","今天仍读得到","卢氏墓志 · 生平日期","纳兰词 · 梦与忌日"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(layer,x,y,text,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const fade=(node,duration=780)=>move(node,[{opacity:.12},{opacity:1}],{duration,easing:"ease-out"});
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],{duration:950,easing:"ease-out"});
    }
    function book(x,y,style="sand"){
      ink(`M${x} ${y}h50v64h-50zm9 0v64`,style);
      trace(`M${x+16} ${y+17}h23m-23 10h23m-23 10h18m-18 10h22`);
    }
    if(state==="editions"||state==="together"){
      fade(box(15,51,146,70,"sand"));
      fade(box(178,51,146,70,"water"),1080);
      label(88,92,title,"heading");
      label(251,92,detail,"heading");
      return;
    }
    if(state==="awake"||state==="jinlu"||state==="threeYears"){
      fade(box(21,50,298,79,"sand"));
      if(detail){
        label(170,78,title,"heading");
        trace("M56 89H284","seam");
        label(170,115,detail,"heading");
      }else{
        label(170,98,title,"heading");
      }
      return;
    }
    if(state==="dreamHands"){
      ink("M25 100l20-17 13 8 9-8 9 5-14 19-13 7-17-4z","sand");
      ink("M101 81 79 94l-8-5-10 11 10 10 12-3 20-11z","water");
      trace("M44 110 56 97l10 5m4 7 13-12","seam");
    }else if(state==="dreamMoon"||state==="sunset"){
      fade(box(21,51,94,76,"water"));
      trace("M53 54v69m35-69v69M23 98h90","seam");
      fade(svg(layer,"circle",{cx:66,cy:state==="dreamMoon"?74:91,r:13,class:state==="dreamMoon"?"tour-ql-paper":"tour-ql-warm"}),1200);
      trace("M25 113q19-8 37 0t50 0","arrow");
    }else if(state==="steps"){
      ink("M19 120h96v-11H92V98H64V86H36v-9H19z","sand");
      trace("M33 59l-6 13m22-14-8 16m25-14-7 16m25-12-7 16","arrow");
    }else if(state==="ash"){
      ink("M30 123q34-15 62 0z","sand");
      const scraps=ink("m44 112 9-8 7 3-7 7zm22 1 9-9 7 6-7 4zm-5-17 10-8 5 3-9 7z","warm");
      move(scraps,[{transform:"translateY(-14px)",opacity:.22},{transform:"translateY(0)",opacity:1}],{duration:1250,easing:"ease-out"});
    }else if(state==="imaginedLetter"||state==="handwritten"){
      const envelope=ink("M27 72h81v48H27zm0 0 41 28 40-28","paper");
      if(state==="handwritten"){
        move(envelope,[{transform:"translateX(-14px)"},{transform:"translateX(5px)"}],{duration:1050,easing:"ease-out"});
        trace("M30 129h77m-7-4 7 4-7 4","arrow");
      }else{
        trace("M33 122v-7m0-9v-6m0-10v-6","seam");
      }
    }else if(["inscription","household","death","grieving","burialDate"].includes(state)){
      ink("M27 123h89v-8H27zm14-8V65l30-10 30 10v50z","sand");
      trace("M54 73v34m12-37v37m12-37v37m12-34v34","seam");
    }else if(state==="collect"){
      for(const [x,y,style] of [[19,60,"sand"],[30,71,"water"],[40,82,"paper"]])fade(box(x,y,57,40,style),x*26);
      trace("M51 94h34m-34 11h26");
    }else{
      if(state==="reprints"||state==="earlyBooks")book(24,51,"water");
      book(43,63);
    }
    label(226,82,title,title.length>12?"label":"heading");
    label(226,117,detail);
  }

  window.tourNalanLushiStage={cards,draw};
})();
