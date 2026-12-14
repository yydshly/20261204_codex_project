(() => {
  "use strict";

  const states={
    town:["archive","1937年 · 四川西北","曲山场，当时属于安县",["王家住的小镇","今日属四川北川"]],
    war:["archive","1937年7月 · 全面抗战爆发","从卢沟桥到川西北",["北平：事变地点","四川：后方动员"]],
    volunteers:["archive","1937年 · 曲山场","一百多名青年报名",["王建堂带队","学生、小贩与农家青年"]],
    assembly:["archive","旧安县县城 · 今安昌一带","县长安排志愿队歇脚",["成云章","大安游艺场"]],
    portraits:["paper","人物旧照 · 拍摄时间不详","父亲王者成 · 儿子王建堂","sichuan-army-portraits.webp"],
    flag:["paper","新华社刊出的复原旗照片","旗面中间一个「死」字","sichuan-army-flag.webp"],
    leftText:["paper","复原旗 · 左侧题字","父亲写下这面旗的用处",["随身带着","受伤可擦血 · 死后可裹身"]],
    handoff:["archive","1937年初冬 · 县城欢送会","白布旗交到王建堂手里",["成云章代为转交","王建堂接过旗"]],
    training:["archive","1937年冬至1938年春","两地各有一项安排",["成都：军管区报到","重庆：整训"]],
    departure:["archive","1938年春 · 队伍出川","编入川军第二十九集团军",["野战补充二团","出川往湖北方向"]],
    front:["archive","湖北 · 抗战前线","王建堂先后参加两场会战",["1938年武汉会战","1943年鄂西会战"]],
    lost:["memory","家属讲述 · 战时","原来那面白布旗遗失",["王建堂幸存","原旗遗失地点未详"]],
    missing:["memory","王烈勋回忆 · 同乡","返乡后未再联系上同乡",["有出发的人数","各人的去向还查不清"]],
    plaque:["memory","1939年春节后 · 家属忆述","门口挂上「父义子忠」木匾",["送来：四川军管区","收下：曲山场王家"]],
    waiting:["memory","战时 · 王家","久候仍没有儿子的音信",["王建堂在前线","家人不知道他的生死"]],
    family:["memory","王烈勋讲述 · 母女离开","妻子带幼女回了娘家",["返乡时母女已离开","娘家确址不标"]],
    homecoming:["memory","抗战后 · 家属回忆","人回来了，母女仍没有消息",["王建堂回到家乡","母女下落未见后续记录"]],
    rewritten:["memory","20世纪80年代 · 王烈勋口述","王建堂凭记忆重写父亲的话",["北川文化馆","侄子王烈勋在场"]],
    display:["paper","大邑安仁 · 建川博物馆","展厅所见是后来复原的旗","sichuan-army-flag.webp"],
    nanyuan:["archive","回看1937年7月 · 北平","南苑军营在北平城南",["下一篇：南苑撤离","官兵和军训团学员"]],
  };
  const cards=Object.fromEntries(Object.entries(states).map(([id,[kind,tag,title]])=>[id,[kind,tag,title,""]]));

  function draw({panel,state,title,svg,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const reveal=(node,delay=0)=>move(node,[{opacity:.1,translate:"0 4px"},{opacity:1,translate:"0 0"}],
      {duration:420,delay,easing:"ease-out"});
    const detail=states[state][3];
    words(layer,17,55,title,"tour-sichuan-stage-title");
    if (typeof detail==="string") {
      svg(layer,"rect",{x:17,y:63,width:303,height:82,rx:4,class:"tour-sichuan-paper"});
      const photo=svg(layer,"image",{x:19,y:65,width:299,height:78,href:"assets/tour/sources/"+detail});
      reveal(photo);
      return;
    }
    detail.forEach((value,index)=>{
      const x=17+154*index;
      const text=svg(layer,"g",{"data-sichuan-note":value});
      svg(text,"rect",{x,y:67,width:149,height:40,rx:4,class:"tour-sichuan-paper"});
      words(text,x+8,92,value,"tour-sichuan-stage-note");
      reveal(text,index*135);
    });
  }

  window.tourSichuanArmyStage={cards,draw};
})();
