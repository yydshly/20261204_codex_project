(() => {
  "use strict";
  const cards={
    news:["archive","朱子素记 · 嘉定收到消息","扬州失守","南京也传来告急的消息"],
    flight:["memory","清县令入城后 · 兵事反复","百姓连夜离家","有人和家中的孩子失散"],
    edict:["archive","闰六月 · 剃发令","男子被要求改换旧发式","嘉定各乡有人聚集抵抗"],
    villages:["paper","闰六月 · 嘉定各乡","有人结成乡兵","各乡的选择并不相同"],
    boats:["paper","闰六月 · 东关外","清军的船停在东关外","朱子素记乡兵对船投火"],
    captive:["memory","据朱子素记 · 东关外的船","她说自己从扬州被掳来","她没有留名，也没能逃出"],
    gates:["paper","朱子素记 · 嘉定分守","东门 侯峒曾 · 西门 黄淳耀","南门 张锡眉 · 北门 朱长祚"],
    levy:["paper","闰六月 · 挨户派人","按住户分三等","上、中户出人也出钱"],
    household:["paper","闰六月 · 小户也得出力","下等户出一人","守城者自备衣服和粮食"],
    rumor:["archive","七月初 · 城内传闻","误传娄塘乡兵打胜了","真实战况尚未传到城里"],
    meal:["paper","七月初 · 逐户煮酒饭","准备犒劳回来的乡兵","据朱子素记"],
    confirmed:["archive","七月初 · 败讯进城","娄塘乡兵溃败","城中改为征人上城"],
    bricks:["paper","七月初 · 备守城墙","烈日下搬砖、运石","入夜还要继续守城"],
    notice:["archive","七月初 · 东关外的榜文","李成栋劝降","侯峒曾、黄淳耀等拒绝"],
    breach:["paper","七月初四 · 大雨，城破","东关北面 · 传本记载","城墙与入城处仅作示意"],
    escape:["memory","七月初四 · 西门","有人请开门出城","门虽开了，路上还有巨石"],
    loss:["memory","七月初四 · 城破以后","清军屠杀城中居民","许多遇难者没有留下姓名"],
    hou:["memory","城破 · 侯家父子","侯峒曾 · 侯元演 · 侯元洁","父子三人死难"],
    versions:["archive","同一件事 · 两书异载","《明史》记一同赴池","朱子素记两子离开后被杀"],
    wallText:["archive","西城僧舍 · 题壁传文","黄淳耀留下文字","计六奇后来录入《明季南略》"],
    quote:["archive","黄淳耀 · 计六奇录题壁文字"],
    collect:["memory","《明季南略》记 · 侯家","金姓读书人与侯家叔辈","城破后收殓死者"],
    coffins:["memory","《明季南略》记 · 僧舍","两具棺木","为黄淳耀、黄渊耀收殓"],
    returning:["memory","七月初十之后 · 返城","幸存者陆续回到嘉定","家人失散，街里冷落"],
    counting:["archive","事后记述 · 「嘉定三屠」","屠杀波及县城与乡镇","次数与死难总数须分别看"],
    taoan:["memory","今上海大学嘉定校园一带","陶庵留碧碑","碑建在西林庵旧址一带"],
    memorial:["memory","今嘉定汇龙潭公园","侯黄两先生纪念碑","园内还有两人塑像"],
    handoff:["paper","1645年 · 长江南岸","嘉定往西北是江阴","接江阴守城"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-jiading-state":state});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    const fade=(node,duration=690)=>move(node,[{opacity:.2},{opacity:1}],{duration,easing:"ease-out"});
    function line(d,style="arrow"){
      const node=ink(d,style);
      node.setAttribute("pathLength","1");
      move(node,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],{duration:1050,easing:"ease-out"});
    }
    function document(){
      ink("M24 49h49l12 12v50H24zm49 0v12h12","paper");
      line("M34 67h33m-33 9h39m-39 9h37m-37 9h27","ink");
    }
    function chip(x,width,name,kind){
      const rect=svg(layer,"rect",{x,y:61,width,height:24,rx:3,class:"tour-ql-"+kind});
      fade(rect);
      label(x+width/2,77,name);
    }
    if(showingQuote){
      label(170,84,text,"quote");
      label(170,110,"据《明季南略》传文");
      return;
    }
    if(state==="gates"){
      ink("M55 78l11-16 29-6 29 6 9 16-9 17-29 7-29-7z","sand");
      label(95,83,"嘉定");
      label(36,83,"西门");
      label(151,83,"东门");
      label(95,52,"北门");
      label(95,119,"南门");
      label(246,68,"侯峒曾 · 东");
      label(246,91,"黄淳耀 · 西");
      label(246,113,"另分守南、北两门");
      return;
    }
    if(state==="rumor" || state==="confirmed"){
      chip(22,99,"娄塘","paper");
      chip(218,99,"嘉定城",state==="rumor"?"sand":"warm");
      line("M124 72h91m-8-6 8 6-8 6");
      label(170,109,state==="rumor"?"误传「大捷」":"实讯传到，转而守城");
      return;
    }
    if(state==="bricks"){
      ink("M16 108h84m-68-1V86h52v21","sand");
      const brick=svg(layer,"rect",{x:48,y:71,width:27,height:13,rx:1,class:"tour-ql-warm"});
      move(brick,[{transform:"translate(-28px,19px)",opacity:.45},{transform:"none",opacity:1}],{duration:1250,easing:"ease-out"});
    }else if(state==="meal"){
      ink("M18 77h77l-15 27H33zm8 0q31-20 61 0","sand");
      line("M38 64q-3-8 3-12m12 11q-4-8 2-12m14 13q-3-7 1-12","seam");
    }else if(state==="boats" || state==="captive"){
      ink("M18 82h79L85 96H30zm32 0V48l33 25z","land");
      line("M14 105q20-8 40 0t40 0","arrow");
    }else if(state==="breach" || state==="escape"){
      ink("M47 50h42l11 15v35l-11 10H47l-13-10V65z","sand");
      if(state==="breach"){
        line("M112 57L92 69m10-2-10 2 3-9");
        fade(ink("M96 63l9 11m-9-1 10-10","seam"));
      }else{
        line("M70 82H19m7-6-7 6 7 6");
        svg(layer,"rect",{x:31,y:90,width:12,height:9,class:"tour-ql-warm"});
      }
    }else if(["memorial","taoan"].includes(state)){
      ink("M37 108h50v8H37zm10 0V55l15-9 14 9v53z","sand");
      fade(ink("M55 65v30m8-30v30m7-25v20","ink"));
    }else if(state==="handoff"){
      chip(21,105,"嘉定","sand");
      chip(214,105,"江阴","land");
      line("M128 74h84m-8-6 8 6-8 6");
      label(170,109,"沿长江南岸向上游");
      return;
    }else{
      document();
    }
    label(214,71,title,title.length>13?"label":"heading");
    label(214,104,detail);
  }
  window.tourJiadingStage={cards,draw};
})();
