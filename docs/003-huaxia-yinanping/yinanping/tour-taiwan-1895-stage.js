(() => {
  "use strict";

  const cards={
    treaty:["archive","1895年4月17日 · 马关","条约写下台湾与澎湖的归属","日军尚未控制全岛。"],
    handover:["archive","1895年6月2日 · 基隆外海","代表在海上办理交割","交割地点与日军登陆地点分开。"],
    recruit:["archive","各乡自行募人 · 铜锣湾与头份","吴汤兴与徐骧各自在乡里召人","秀才也称生员。两处募人地点不同。"],
    jiang:["archive","新竹城周边 · 抵抗仍在继续","北埔募兵的姜绍祖遇难","新竹城易手后，周边仍有战斗。"],
    supplies:["archive","苗栗后龙溪畔 · 西山尾","乡亲给退守的人送来水粮","赖襄臣、陈捷顺等人的水粮合记。"],
    bagua:["archive","8月28日 · 彰化八卦山","吴汤兴在彰化战死","徐骧与部分乡勇转到南线。"],
    rice:["archive","《台湾通史》· 南线乡间","村民蒸了饭送给队伍","书中未列送饭者的姓名。"],
    dounan:["archive","南线遇难 · 《台湾通史》","他里雾，今斗南","连横的书中写徐骧在此中弹。"],
    accounts:["archive","徐骧遇难 · 两种记载","史料所记的最后地点有分歧","两地标记各代表一种记载。"],
    tainan:["archive","10月20日夜 · 台南府城","巴克礼和士绅代表出城交涉","次日清晨，日军进入府城。"],
    poem:["memory","1896年春 · 隔海写诗","丘逢甲《春愁》","写的是诗人感受，诗句中的人数并非统计。"],
    archive:["memory","雾峰林家 · 栎社诗稿","后人抢救诗稿并捐给台大图书馆","现可查数字典藏。"],
    memorial:["memory","彰化 · 八卦山纪念地","吴汤兴的曾孙参加过公祭","馆舍照片摄于2014年。"],
  };

  const rows={
    treaty:[["台湾及附属岛屿","条约第二条"],["澎湖群岛","同条另列"]],
    handover:[["李经方","清朝代表"],["桦山资纪","日本代表"]],
    recruit:[["铜锣湾","吴汤兴领乡勇"],["头份","徐骧所部有田赋军"]],
    jiang:[["北埔","姜绍祖募人"],["新竹周边","后在战事中遇难"]],
    bagua:[["留在彰化","吴汤兴在战斗中遇难"],["往云林一带","徐骧继续带队作战"]],
    dounan:[["地点一说","他里雾 · 今斗南"]],
    accounts:[["《台湾通史》","他里雾 · 今斗南"],["苗栗地方记述","曾文溪一带"]],
    tainan:[["10月20日夜","地方代表出城交涉"],["10月21日晨","日军进入府城"]],
    poem:[["隔着台湾海峡","1896年春作《春愁》"]],
    archive:[["雾峰林家","震后抢救诗稿"],["台湾大学图书馆","入藏、数字化"]],
  };

  function draw({panel,state,title,detail,svg,path,words,move}) {
    const body=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,style="note")=>words(body,x,y,value,"tour-yiwei-"+style);
    const appear=(node,index=0)=>move(node,[{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:450,delay:index*130,easing:"ease-out"});

    label(17,60,title,"title");
    if(state==="memorial"){
      const picture=svg(body,"image",{x:19,y:66,width:121,height:76,href:"assets/tour/sources/baguashan-museum-2014.webp",preserveAspectRatio:"xMidYMid slice"});
      label(155,92,"八卦山抗日保台史迹馆","entry");
      label(155,115,"2014年 · 纪念地照片");
      appear(picture);
      return;
    }
    if(state==="rice" || state==="supplies"){
      const food=svg(body,"g",{"data-yiwei-object":"grain"});
      path(food,"M16 98h48l-7 13H23zm8-3q0-9 16-9t16 9m-26-7q2-8 6-7m11 9q0-10 5-11","tour-yiwei-prop");
      label(74,103,state==="rice"?"附近村民把饭送到队伍":"公馆 · 赖襄臣","entry");
      if(state==="supplies"){
        const water=svg(body,"g",{"data-yiwei-object":"water"});
        path(water,"M171 90h24m-20-1v7q-9 8-8 16 1 6 9 8h14q8-2 9-8 1-8-8-16v-7","tour-yiwei-prop");
        label(204,104,"石围墙 · 陈捷顺","entry");
        appear(water,1);
      }
      appear(food);
    }else {
      const items=rows[state];
      items.forEach(([lead,note],index)=>{
        const x=16+index*156;
        const item=svg(body,"g");
        svg(item,"rect",{x,y:72,width:148,height:49,rx:4,class:"tour-yiwei-card"});
        words(item,x+8,90,lead,"tour-yiwei-entry");
        words(item,x+8,109,note,"tour-yiwei-note");
        appear(item,index);
      });
    }
    label(17,143,detail);
  }

  window.tourTaiwan1895Stage={cards,draw};
})();
