(() => {
  "use strict";

  const cards = {
    childhood:["archive","容城 ·《明史》本传","从放牛到进村塾读书","哥哥替他向父亲开口"],
    suburbs:["archive","1550年 · 庚戌之变","俺答军逼近京师","古北口、密云、京城外"],
    market:["archive","宣府、大同 · 边地马市","仇鸾主张以交易缓和冲突","边境双方设场交易"],
    defense:["archive","杨继盛《论马市疏》","他担心开市之后松弛防守","杨继盛在奏疏里的判断"],
    school:["archive","狄道 · 今甘肃临洮","请经师教当地子弟","据《明史》本传"],
    soldHorse:["archive","狄道 · 杨继盛任典史","卖马置田，资助学生","《明史》记下了这批地方子弟"],
    charges:["archive","1553年 ·《请诛贼臣疏》","十条罪状、五种结党手法","下文选取杨继盛原疏中的例子"],
    merit:["archive","奏疏指控 · 军功","严家子孙冒领战功","报上的战功成了升官的凭据"],
    soldiers:["archive","奏疏指控 · 士卒","将官送礼求官，再克扣士卒","杨继盛追问钱最后从哪里出"],
    civilians:["archive","奏疏指控 · 百姓","地方官送礼升迁，再向百姓多收","这是奏疏列出的连带后果"],
    paperPath:["archive","奏疏指控 · 文书流转","有奏疏先送严嵩过目","杨继盛指称他借此遮拦言路"],
    princes:["archive","奏疏末尾 · 请求查问","裕王、景王是嘉靖帝的儿子","原疏也请皇帝问内阁大臣"],
    inquiry:["archive","原疏与后来的指控","请皇帝查问，变成了案由","据《明史》所载"],
    prison:["archive","京师 · 皇帝下令关押","入诏狱，受杖一百","之后交刑部定罪"],
    sentence:["archive","刑部 · 拟定罪名","以假传亲王命令拟死罪","刑部侍郎王学益主张"],
    objection:["archive","刑部郎中 · 史朝宾","对拟定罪名有异议","后来被调出京师"],
    wait:["archive","1553—1555年 · 京师","判了死刑，暂缓执行","从下狱到处决跨三个年头"],
    review:["archive","1555年秋 · 复核死刑","张经、李天宠另案判死","杨继盛案当时仍在等复核"],
    addName:["archive","《明史》· 列名奏准","杨继盛被附在两人名字后","据本传，名单由严嵩附奏"],
    support:["archive","张氏《愿代夫死疏》","她靠纺线、做鞋供给饭食","出自张氏的陈述"],
    plea:["archive","张氏 · 到宫门递疏","她请求再审，也提出愿代夫死","据张氏奏疏和《明史》"],
    blocked:["archive","《明史》所记 · 宫门请命","这份奏疏被严嵩压下","张氏的请求未能改变结果"],
    will:["archive","《杨椒山先生集》· 遗嘱","留给两个儿子","写家里如何相处，如何接济亲友"],
    care:["archive","遗嘱 · 给两兄弟的交代","姐姐遇困，要接济照顾","有余力，也帮遇上难处的亲友"],
    yearbook:["archive","王世贞《行状》· 临刑前","长子杨应尾接过自写年谱","另有一份遗嘱留给家里"],
    execution:["archive","1555年 · 京师","《明史》记处决于西市","地图标北京城区"],
    poem:["archive","《杨忠愍集》· 临刑诗节录"],
    removed:["memory","1562年 · 嘉靖四十一年","严嵩罢官","距杨继盛被处决已七年"],
    honored:["memory","隆庆初年 · 朝廷追赠","追赠官职，谥忠愍","史书记录了死后的褒恤"],
    son:["memory","应尾 · 保存父亲的年谱","请王世贞写行状，徐阶写墓志","据王世贞行状与徐阶墓志"],
    baoding:["memory","保定 · 地方请求纪念","建祠，祠名旌忠","京师旧居后来也改为祠"],
    collection:["memory","今日 · 河北博物院","藏《明杨继盛谏草卷》","按河北省文物局公布的馆藏标示"],
  };

  const chains = {
    market:{steps:["宣府与大同","设场交易","蒙古边众"],current:1,arrows:["⇄","⇄"]},
    defense:{steps:["开马市","担忧松懈","边军、百姓"],current:2},
    soldHorse:{steps:["卖马","置田","资助学生"],current:2},
    merit:{steps:["地方报功","严家子孙","获授官职"],current:1},
    soldiers:{steps:["将官送礼","求得任用","士卒受扣"],current:2},
    civilians:{steps:["地方官送礼","求升迁","向百姓多收"],current:2},
    paperPath:{steps:["朝臣上疏","先过严嵩","再送御前"],current:1},
    princes:{steps:["杨继盛上疏","向皇帝请求","查问二王"],current:2},
    inquiry:{steps:["请问裕景二王","严嵩从旁构陷","嘉靖下令审问"],current:1},
    sentence:{steps:["王学益拟罪","假传王命","拟处死刑"],current:1},
    objection:{steps:["刑部拟罪","史朝宾反对","被调离京"],current:1},
    support:{steps:["张氏纺线做鞋","筹措饭食","供给狱中"],current:0},
    plea:{steps:["张氏写疏","到宫门请命","请求再审"],current:1},
    blocked:{steps:["张氏上书","严嵩压下","御前"],current:1,blocked:true},
    yearbook:{steps:["杨继盛自写","交给长子","杨应尾保存"],current:1},
    son:{steps:["杨应尾带年谱","王世贞写行状","徐阶写墓志"],current:1},
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}) {
    const graphic=svg(panel,"g",{"aria-hidden":"true"});
    const accent=node=>move(node,[{opacity:.28},{opacity:1}],{duration:660,easing:"ease-out"});
    const stroke=(d,className="tour-yj-ink")=>path(graphic,d,className);
    const label=(x,y,value)=>words(graphic,x,y,value,"tour-yj-label");
    const chain=chains[state];
    if(chain) {
      chain.steps.forEach((step,i)=>{
        if(i){
          const blocked=chain.blocked && i===2;
          const connector=svg(graphic,"g",{"data-document-link":i,"data-blocked":String(Boolean(blocked))});
          words(connector,116+(i-1)*106,81,blocked?"×":chain.arrows?.[i-1]??"→",blocked?"tour-yj-blocked":"tour-yj-link");
          if(i===chain.current||blocked)accent(connector);
        }
        const x=16+i*106;
        const item=svg(graphic,"g",{"data-document-step":i,"data-current":i===chain.current});
        svg(item,"rect",{x,y:54,width:94,height:40,rx:3,class:"tour-yj-step"});
        words(item,x+47,79,step,"tour-yj-card-label");
        if(i===chain.current)accent(item);
      });
      if(state==="support"){
        stroke("M25 105h36m-25 9 12-14m-7 5q-9 10 9 9m66-3h13q6 0 6-5v-4h12v4q9 4 11 8h-42z");
      }
    } else if(state==="review" || state==="addName"){
      svg(graphic,"rect",{x:24,y:48,width:291,height:64,rx:2,class:"tour-yj-step"});
      label(39,69,"另案 · 张经、李天宠");
      stroke("M36 76h267","tour-yj-rule");
      if(state==="addName"){
        const added=svg(graphic,"g",{"data-review-insertion":"yang-jisheng"});
        words(added,39,98,"附名 · 杨继盛","tour-yj-emphasis");
        move(added,[{opacity:0,transform:"translateX(19px)"},{opacity:1,transform:"none"}],{duration:920,easing:"ease-out"});
      } else label(39,98,"杨继盛案另在狱中");
    } else if(state==="wait" || state==="removed" || state==="honored"){
      const years=["1553","1555","1562","1567"];
      const names=["下狱","处决","严嵩罢官","追赠"];
      const active=state==="wait"?1:state==="removed"?2:3;
      stroke("M48 74H286","tour-yj-rule");
      years.forEach((year,i)=>{
        const x=48+79*i;
        const stop=svg(graphic,"g",{"data-case-year":year,"data-current":i===active});
        svg(stop,"circle",{cx:x,cy:74,r:i===active?6:4,class:"tour-yj-step"});
        words(stop,x,63,year,"tour-yj-card-label");
        words(stop,x,101,names[i],"tour-yj-card-label");
        if(i===active)accent(stop);
      });
    } else if(state==="charges"){
      stroke("M28 50h282v59H28zM166 49v61","tour-yj-sheet");
      label(58,69,"指控");
      label(187,69,"列举结党手法");
      words(graphic,58,96,"十条罪状","tour-yj-emphasis");
      words(graphic,187,96,"五种做法","tour-yj-emphasis");
    } else if(state==="prison" || state==="execution"){
      stroke("M62 105h216m-176 0V65h136v40M86 65l83-20 85 20zM129 70v35m22-35v35m38-35v35m22-35v35");
      const shade=svg(graphic,"rect",{x:130,y:70,width:79,height:34,class:"tour-yj-shade",
        "data-case-place":state==="prison"?"prison":"west-market"});
      if(state==="execution")move(shade,[{opacity:.1},{opacity:.83}],{duration:1200,easing:"ease-in-out"});
      if(state==="prison")label(151,92,"诏狱");
    } else if(showingQuote || ["will","care","collection"].includes(state)){
      stroke("M31 107V53q72-11 135 0 66-11 141 0v54q-72-8-141 2-66-9-135-2zM166 54v55","tour-yj-sheet");
      if(showingQuote){
        const [first,second]=text.split("，");
        words(graphic,48,84,first+"，","tour-yj-emphasis");
        words(graphic,181,84,second,"tour-yj-emphasis");
      } else {
        label(49,83,state==="collection"?"馆藏谏草":"遗嘱");
        label(183,83,state==="care"?"照顾姐姐":state==="collection"?"河北博物院":"交给儿子");
      }
      accent(graphic);
    } else {
      const icon=state==="suburbs"?"M44 101h248m-216 0V76h21V63h26v13h24v25m44 0V70h25v-9h25v9h20v31m-110-13h35m-8-4 8 4-8 4":
        "M49 103h241m-210 0V72h179v31M68 72l100-23 101 23zM145 80h48v23m-24-23v23";
      accent(stroke(icon));
    }
    if(!showingQuote)words(panel,17,137,title,"tour-yj-title");
    words(panel,17,showingQuote?142:159,showingQuote?"文集所收版本 ·《明史》另载异文":detail,"tour-yj-label");
  }

  window.tourYangJishengStage = {cards,draw};
})();
