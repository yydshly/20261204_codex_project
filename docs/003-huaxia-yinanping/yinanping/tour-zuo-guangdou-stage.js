(() => {
  "use strict";

  const cards={
    water:["paper","《明史》· 左光斗任御史后管屯田","引水灌田，多水时疏排","画水流关系，旧河渠位置未详"],
    memorial:["paper","1624年 · 朝廷弹劾","杨涟上疏，左光斗参与商议","左光斗自己也准备上奏"],
    dismissed:["paper","1624年 · 朝廷撤职","左光斗与杨涟被撤职","后来又被牵进汪文言案"],
    inquest:["paper","1625年 · 汪文言案","重办旧案，牵进左光斗","魏忠贤一方随后派人逮捕"],
    coerced:["paper","《明史》· 押到京师以后","严刑下出现不实供认","仍关在诏狱，未交刑部审理"],
    farewell:["paper","《明史》· 父老子弟送别","乡亲拉住马头，差役也落泪","人物数量示意，具体路口不详"],
    shelter:["paper","《清史稿》与《清史列传》· 营救","孙奇逢、鹿正、张果中照应亲人","姓名随史传保存，确切住处未详"],
    blocked:["paper","孙奇逢写信到榆关","孙承宗请入京，当时未获准","连线表示请援的方向"],
    funds:["paper","《明史》· 容城、定兴的奔走","生员捐钱，试图延缓讯问","官府追的是所谓赃款，图示不计钱数"],
    tooLate:["paper","1625年 · 救助未能赶上","左光斗、杨涟已死在狱中","捐助人与往来的具体人数未详"],
    source:["paper","清初 · 方苞《左忠毅公轶事》","开篇注明这段往事由父辈讲来","寺院、狱门细节均为后出记述"],
    cloak:["paper","方苞追述 · 京畿寺中","读完文章，给学生盖上衣裘","无寺名，不指认具体地点"],
    examination:["paper","方苞追述 · 考试之后","将史可法的考卷列在第一","后来还请他见家里人"],
    gate:["paper","方苞追述 · 守狱人","守狱人答应引史可法进去","狱门画面只示意关系"],
    basket:["paper","方苞追述 · 狱门外","史可法换旧衣、背筐入内","并未记明京师的具体狱门"],
    encounter:["paper","方苞追述 · 狱内相见","从声音认出学生，催他离开","引语来自清初成文的追述"],
    quote:["paper","方苞《左忠毅公轶事》· 追述中的一句话"],
    leave:["paper","方苞追述 · 史可法离狱","学生没有再说话，赶快离开","京师狱门只是关系示意"],
    died:["paper","回到《明史》· 1625年","左光斗与杨涟同日遇害","传记记下了两人死于狱中"],
    family:["paper","《明史》· 追索牵连家属","兄长左光霁、左母都去世","亲族也被拘系、追缴"],
    bones:["paper","《清史稿》· 后来仍有人奔走","照应这些案子的亲属和归葬","左光斗墓旧志记在桐城白沙岭"],
    awards:["paper","魏忠贤倒台后 · 朝廷追赠","左光斗获追赠官职","追谥忠毅在更后的弘光朝"],
    title:["paper","南明弘光朝廷 · 追谥","左光斗获谥忠毅","方苞篇名由此可以读懂"],
    visit:["paper","方苞追述 · 后来往来桐城","史可法去问候老师家的长辈","史传另载其在桐城一带的战事"],
    defense:["paper","1645年 · 南明守扬州","史可法传令向各镇求援","援军没有到，扬州失守"],
    robe:["paper","扬州城破以后 · 梅花岭","家属没有辨认到遗体","以衣冠纪念史可法"],
    memories:["paper","今天 · 桐城与扬州","左忠毅公祠、史可法纪念馆","图上是可寻访的现代地点"],
  };
  const pairs={
    memorial:["杨涟上疏","左光斗参与商议"],dismissed:["准备奏疏","尚未上呈就被撤职"],inquest:["重办汪文言案","牵连左光斗"],
    coerced:["严刑下供认","仍在诏狱"],shelter:["左、魏家人","乡里照应"],blocked:["写信请孙承宗营救","孙承宗请入京未获准"],
    tooLate:["谋以筹款延缓","人已死于狱中"],source:["父辈讲来","清初方苞追记"],
    examination:["考卷列第一","请见家里人"],encounter:["史可法进狱","左光斗催他离开"],leave:["学生离开狱门","后来将往事告人"],
    died:["左光斗 · 狱中死","杨涟 · 同日遇害"],family:["兄长左光霁","母亲与亲族"],bones:["救人未及","仍有人照应归葬"],
    awards:["魏忠贤倒台","朝廷后来追赠"],title:["左光斗","弘光朝谥忠毅"],
    visit:["史可法往来桐城","问候老师家长辈"],defense:["扬州发出求援","各镇援军未到"],
    memories:["桐城 · 左忠毅公祠","扬州 · 史可法纪念馆"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-zuo-guangdou-state":state});
    const ink=(d,kind="ink",into=art)=>path(into,d,"tour-ql-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-ql-label");
    const enter=(node,x=0,y=5,duration=680)=>move(node,[
      {opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function tag(x,y,width,value,accent=false){
      const group=svg(art,"g",{});
      svg(group,"rect",{x,y,width,height:25,rx:3,class:accent?"tour-ql-warm":"tour-ql-paper"});
      label(x+width/2,y+17,value,group);
      return group;
    }
    function arrow(d){
      const route=ink(d,"arrow");
      route.setAttribute("pathLength","1");
      move(route,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration:880,easing:"ease-out"});
    }

    if(showingQuote){
      ink("M24 57q72-10 146 4 74-13 146-4v73q-73-12-146 1-74-13-146-1zm146 4v12","paper");
      words(art,170,105,text,"tour-zhou-inscription");
      words(panel,17,175,"方苞清初追述 · 引语随文章传下","tour-ql-caption");
      enter(art);
      return;
    }

    if(state==="water"){
      ink("M20 66q66-25 111 1t74-4l10 16q-43 19-89 0t-101 3z","water");
      ink("M229 49h87v72h-87zM229 72h87m-87 23h87m-59-46v72m30-72v72","land");
      ink("M202 60h7v35h-7z","sand");
      arrow("M36 75q61-23 99 0t60 3 44 2l-7-4m7 4-7 4");
      label(205,116,"闸");
      label(125,111,"疏河与引水");
    }else if(state==="farewell"){
      const horse=svg(art,"g",{"data-object":"escort-horse"});
      ink("M139 106l9-24 34-10 54 3 15-19 31 6 4 11-18 5-10 19-11 14m-64-18-10 22m55-20-6 21","ink",horse);
      ink("M269 58l2-7 7 9m-97 14-10-8 10-10h18l9 12","seam",horse);
      const neighbors=svg(art,"g",{"data-object":"neighbors"});
      ink("M55 78a6 6 0 1 0 .01 0m-5 15-8 22m9-21 16 17m24-38a6 6 0 1 0 .01 0m-2 14-9 27m10-27 16 10 21-13","ink",neighbors);
      enter(neighbors,-12,4);
      label(94,127,"父老子弟");
      label(249,127,"押送的差役");
    }else if(state==="funds"){
      const bowl=svg(art,"g",{"data-object":"pooled-money"});
      ink("M202 78q50 13 101 0l-12 30q-39 17-77 0z","warm",bowl);
      [222,248,275].forEach((x,index)=>{
        const group=svg(bowl,"g",{});
        svg(group,"circle",{cx:x,cy:68+index%2*9,r:8,class:"tour-ql-sand"});
        enter(group,-25-index*10,-13,500+index*160);
      });
      tag(19,70,135,"乡里和生员");
      arrow("M157 84h35l-7-5m7 5-7 5");
      label(113,122,"凑钱谋求缓办");
    }else if(state==="cloak"||state==="robe"){
      ink("M46 130h125v-5H49zM63 104h97v20H63zM111 48q-5 16-41 25l-20 32q57 13 114-3l-10-32q-31-8-32-22z","land");
      const overlay=ink("M108 49q-1 18-42 29m53-29q6 22 35 24m-44-19v59","seam");
      enter(overlay,0,-8);
      tag(179,72,139,state==="cloak"?"方苞写到衣裘":"家人以衣冠纪念",true);
    }else if(state==="gate"||state==="basket"){
      ink("M18 126h138V70l-11-13H28L18 70zm23 0V71h88v55m-66-53v53m22-53v53m22-53v53","sand");
      if(state==="basket"){
        const basket=ink("M195 86h89l-11 32h-65zM207 86q2-53 64 0m-57 5 8 23m6-23 8 23m6-23 8 23m6-23 8 23","warm");
        enter(basket,11,0);
        label(239,136,"旧衣、背筐");
      }else{
        arrow("M179 87h40l-6-5m6 5-6 5");
        tag(225,73,102,"守狱人引入",true);
      }
    }else{
      const [left,right]=pairs[state];
      tag(15,73,141,left);
      arrow("M161 86h18l-5-4m5 4-5 4");
      enter(tag(184,73,141,right,true),8,0);
    }
    words(panel,17,153,title,"tour-ql-title");
    words(panel,17,176,detail,"tour-ql-caption");
  }

  window.tourZuoGuangdouStage={cards,draw};
})();
