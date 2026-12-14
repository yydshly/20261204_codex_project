(() => {
  "use strict";
  const cards={
    father:["memory","1645年 · 松江抗清失利","夏允彝投水而死","夏完淳后来仍参与抗清"],
    choice:["archive","《狱中上母书》· 夏完淳自述","父亲去世后仍继续起事","把恢复明朝与父辈之事相连"],
    chen:["memory","1647年 · 江南追查","陈子龙被捕","押解途中投水而死"],
    arrest:["archive","1647年 · 夏完淳被捕","史书与后出记载说法有别","可以确认被押赴南京"],
    twoMothers:["paper","《狱中上母书》","嫡母、生母都还在","落笔时，一家人已难相聚"],
    care:["paper","信里回忆小时候","家人教他礼节和诗","把干爽的地方留给孩子"],
    olderSister:["paper","《狱中上母书》· 两项托付","嫡母托给姐姐义融","生母一项随后交代"],
    youngerSister:["paper","《狱中上母书》· 两项托付","嫡母托给姐姐义融","生母托给妹妹昭南"],
    separated:["archive","信中所写的一家人","身处各地","连死生的消息也难互通"],
    nephew:["paper","《狱中上母书》· 家事","家事交给外甥武功","接着再托付一件事"],
    wife:["paper","《狱中上母书》· 妻子","请外甥武功照料钱氏","两人结婚两年"],
    expecting:["paper","《狱中上母书》· 妻儿","钱氏尚有身孕","孩子未出生"],
    heir:["paper","《狱中上母书》· 身后","即使没有男孩","也别为了续嗣另立后人"],
    lamp:["paper","《狱中上母书》· 祭日所愿","一杯清酒","一盏灯"],
    otherLetter:["archive","另见《遗夫人书》传本","写给妻子钱氏","也谈家人以后的生计"],
    death:["memory","1647年秋 · 南京","夏完淳遇害","按旧时计岁十七岁"],
    burial:["memory","据汪端《明三十家诗选》","杜登春、沈羽霄收殓","归葬于父墓旁"],
    uncertain:["archive","两位母亲的后续","书信记下了托付","史料未详家人怎样接手"],
    survival:["archive","方授《南冠草序》","在杭州见过两封书信","出狱传递过程未详"],
    edition:["archive","清代松江读书人辑刻文集","庄师洛、何其伟等","后人仍能读到家书"],
    memorial:["memory","今松江小昆山镇 · 荡湾村北","夏允彝、夏完淳父子墓","陈毅题写墓碑"],
  };

  const handoffRows={
    olderSister:[["嫡母","姐姐义融","照料"],["生母",null,null]],
    youngerSister:[["嫡母","姐姐义融","照料"],["生母","妹妹昭南","照料"]],
    nephew:[["家中事务","外甥武功","接手"]],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-xia-wanchun-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(layer,x,y,value,"tour-ql-"+style);
    function trace(d,style="arrow"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:650,easing:"ease-out"});
    }
    const fade=node=>move(node,[{opacity:.08},{opacity:1}],{duration:510,easing:"ease-out"});
    if(state==="wife"){
      for(const [name,task,y] of [["家中事务","接手",53],["妻子钱氏","照料",98]]){
        svg(layer,"rect",{x:21,y,width:108,height:28,rx:3,class:"tour-ql-paper"});
        label(75,y+19,name);
        label(162,y+10,task);
      }
      svg(layer,"rect",{x:211,y:76,width:108,height:28,rx:3,class:"tour-ql-warm"});
      label(265,95,"外甥武功");
      ink("M211 90h-26V72h-52m7-5-7 5 7 5","arrow");
      trace("M185 90v27h-52m7-5-7 5 7 5");
      return;
    }
    const rows=handoffRows[state];
    if(rows){
      for(const [index,[recipient,helper,task]] of rows.entries()){
        const y=rows.length===1?64:51+index*43;
        const active=index===rows.length-1&&Boolean(helper);
        svg(layer,"rect",{x:21,y,width:108,height:29,rx:3,class:"tour-ql-paper"});
        label(75,y+19,recipient);
        if(!helper)continue;
        const box=svg(layer,"rect",{x:211,y,width:108,height:29,rx:3,class:active?"tour-ql-warm":"tour-ql-paper"});
        const d=`M210 ${y+19}h-77m7-5-7 5 7 5`;
        if(active){fade(box);trace(d);}
        else ink(d,"arrow");
        label(170,y+12,task);
        label(265,y+19,helper);
      }
      return;
    }
    if(state==="lamp"){
      ink("M24 111h68M33 91h32l-5 17H38zm46 16V88m-8 0h16l-3 9H74z","sand");
      fade(ink("M77 88q-6-7 3-15 5 10-3 15z","warm"));
    }else if(state==="memorial"){
      ink("M33 115h58v8H33zm8 0V66l10-9h21l10 9v49z","sand");
      trace("M53 73v24m10-24v24m9-24v24","ink");
    }else{
      if(state==="otherLetter"||state==="survival")ink("M22 56h48v63H22z","sand");
      ink("M32 64h50l11 11v50H32zm50 0v11h11","paper");
      trace("M42 81h34m-34 10h41m-41 10h35m-35 10h27","ink");
    }
    label(214,79,title,title.length>12?"label":"heading");
    label(214,111,detail);
  }

  window.tourXiaWanchunStage={cards,draw};
})();
