(() => {
  "use strict";

  const cards={
    years:["archive","1877—1878年 · 丁戊奇荒","从河西的军粮，转到河南的赈粮","丁丑、戊寅是重灾的两个年份。"],
    memorial:["archive","河南巡抚李庆翱奏折 · 据《申报》转载","春夏旱，入冬雨雪仍少","奏折还记粮价上涨、百姓难以糊口。"],
    reports:["archive","《申报》· 1878年2月27日","河南助赈局的来函登上报纸","信从赈区发出，也让报纸读者看见灾情。"],
    workshop:["archive","苏州桃花坞公所 · 据图册研究","谢家福主持 · 田子琳参与绘图","江南同人写题和诗，刻工、印工名单未详。"],
    printed:["archive","1878年 · 《河南奇荒铁泪图》","十二幅木版画印成一册","每幅配短题和诗说，便于分发劝捐。"],
    first:["archive","看图册 · 第一图","画上有人登梯拆屋","看屋顶与梯子"],
    pawn:["archive","看图册 · 第一图配文","农具和衣物也拿去典当","典当写在旁边的说明"],
    house:["archive","看图册 · 第一图及配文","最后卖田，拆下房料换粮","画和题写的是怎样失去家产"],
    reading:["archive","看图册 · 能辨到哪一步","这户人家的姓名不详","图里也没有村名"],
    appeal:["archive","看图册 · 第十二图","神明赐福的画面用来劝捐","这是图册的劝善画法"],
    collection:["archive","桃花坞 · 劝捐图怎样用","先看图，再把捐款交到赈捐处","也可以把图分送给其他读者。"],
    ledger:["archive","看报载 · 1878年4月22日","桃花坞的捐数可以查","清单记录的是收款，发放另有记录。"],
    witness:["archive","看实地来函 · 1878年7月2日《申报》","张步洲写下渡过黄河后的旱情","来信写的是亲历地段，未定出图中农家。"],
    mountains:["archive","看实地来函 · 凌砺生写于济源","山路远，住户散","日行山路也只能查到少量住户。"],
    limits:["memory","把两类材料放在一起读","图中人家与赈册对不上","后来的领粮和复耕情况仍未详。"],
    london:["archive","看译刊 · 伦敦1878年","理雅各译文，刊本保留版画","扉页署伦敦与刊年"],
    memory:["memory","三种材料留下了不同的事","图页、来信、捐款清单","画中拆房的那户人家依然无名。"],
  };
  const flows={
    years:["1877 · 丁丑","1878 · 戊寅"],
    memorial:["久旱少雨","粮价上涨","家中缺粮"],
    reports:["河南赈局","来函报灾","苏沪传阅"],
    workshop:["筹赈编印","绘图写说","木版印书"],
    printed:["木版","印页","分送图册"],
    collection:["看图明白","自愿助捐","公所经收"],
    ledger:["公所收捐","报纸刊登","读者查阅"],
    witness:["开封","渡黄河北行","济源赈局"],
    mountains:["各户分散","翻山入村","逐户查访"],
    limits:["图册 · 家庭无名","来信 · 写明地名"],
    memory:["看图页","读来信","查捐数"],
  };
  const plates={
    first:["plate-i",["图面","梯子通向屋顶","屋上有人取房料"],[7,9,97,49]],
    pawn:["plate-i",["配文","先宰耕牛","再典当农具衣物"]],
    house:["plate-i",["图文对读","田地与房料","也拿去换粮"],[8,13,101,104]],
    reading:["plate-i",["可核到这里","户名 · 未记","村名 · 未记"]],
    appeal:["plate-xii",["劝捐画面","捐资 · 积善","图中描绘赐福"]],
    london:["title",["伦敦重刊","理雅各译文","保留原有图样"]],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,text,style="label")=>words(diagram,x,y,text,"tour-iron-"+style);
    const box=(x,y,width,height,style)=>svg(diagram,"rect",{x,y,width,height,rx:4,class:"tour-iron-"+style});
    const reveal=(node,delay=0)=>move(node,[{opacity:.28,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:530,delay,easing:"cubic-bezier(.22,.65,.34,1)"});

    if (plates[state]) {
      const [image,notes,spotlight]=plates[state];
      const page=svg(diagram,"g");
      svg(page,"rect",{x:15,y:43,width:110,height:121,rx:2,class:"tour-iron-frame"});
      svg(page,"image",{x:20,y:48,width:100,height:111,
        href:"assets/tour/sources/iron-tears-"+image+".webp","data-plate":image});
      if (spotlight) {
        const [x,y,width,height]=spotlight;
        svg(page,"rect",{x:18+x,y:47+y,width:width*.79,height:height*.94,class:"tour-iron-outline"});
      }
      if (["first","appeal","london"].includes(state))reveal(page);
      label(139,59,notes[0],"eyebrow");
      label(139,84,notes[1],"title");
      label(139,106,notes[2],"caption");
      path(diagram,"M139 116H316","tour-iron-rule");
      label(139,136,detail,"note");
      label(139,155,"伯克利馆藏 · 1878年伦敦本","source");
      return;
    }

    label(17,62,title,"title");
    const items=flows[state];
    const width=items.length===2?140:92;
    const gap=items.length===2?24:15;
    items.forEach((name,index)=>{
      const x=17+index*(width+gap);
      const group=svg(diagram,"g");
      svg(group,"rect",{x,y:76,width,height:40,rx:4,class:"tour-iron-"+(index===items.length-1?"selected":"tile")});
      words(group,x+width/2,100,name,"tour-iron-label");
      reveal(group,index*200);
      if(index<items.length-1) {
        const end=x+width+gap-3;
        path(diagram,"M"+(x+width+2)+" 96H"+end+"m0 0-4-3m4 3-4 3","tour-iron-link");
      }
    });
    label(17,137,detail,"note");
  }

  window.tourIronTearsStage={cards,draw};
})();
