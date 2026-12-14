(() => {
  const cards={
    pressure:["形势 · 1937年7月下旬",["7日 · 卢沟桥","事变发生","26日 · 廊坊","日军进攻","28日 · 南苑","守军遭到围攻"]],
    rejoin:["27日 · 赵登禹赶来增援",["团河","南面来援","南苑","转入营地"]],
    cut:["28日清晨 · 联络中断",["南苑营区","通讯被毁","北平南城","公路受阻"]],
    withdraw:["28日中午 · 守军开始撤离",["南苑","营区失守","北平南城","向北撤出"]],
    fallen:["28日 · 两位将领在撤离中战死",["佟麟阁","二十九军副军长","赵登禹","一三二师师长"]],
    survivors:["走出南苑的另一队人",["见于房山政协文史资料","队伍里有教官和受训军官","伤亡名单和个人去向未记全"]],
    village:["时村 · 乔德林多年后的回忆",["乔德林当年十三岁","战事中一家人躲进地窖","营区以北的村民也受战事波及"]],
    burial:["时村乡亲收埋阵亡士兵",["村民在路旁埋葬战士","多数人的名字没有留下记录"]],
    roads:["1947年 · 北平市政府命名",["佟麟阁路","北京西城","赵登禹路","北京西城"]],
    next:["下一篇 · 上海四行仓库",["1937年7月","北平南苑","1937年10月","苏州河北岸"]],
  };

  function draw({panel,state,svg,move}){
    const [title,labels]=cards[state];
    const ink="#364e47", clay="#8d4e39", line="#a9906d", paper="#f9f0d8", sage="#e2e9dd";
    const root=svg(panel,"g",{"aria-hidden":"true"});
    function text(parent,x,y,value,size=14,fill=ink,weight=600){
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":weight,"text-anchor":"middle"}).textContent=value;
    }
    function box(parent,x,y,width,height,warm){
      svg(parent,"rect",{x,y,width,height,rx:4,fill:warm?paper:sage,stroke:line});
    }
    function reveal(node,delay=0){
      move(node,[{opacity:0,translate:"0 5px"},{opacity:1,translate:"0 0"}],{duration:510,delay,easing:"ease-out"});
    }

    text(root,170,43,title,16,ink,700);
    if(state==="cut"){
      const link=svg(root,"g",{"data-nanyuan-motion":"cut"});
      svg(link,"path",{d:"M70 92h88m24 0h88",fill:"none",stroke:ink,"stroke-width":2,"stroke-dasharray":"5 4"});
      const joint=svg(link,"path",{d:"M158 92h24",fill:"none",stroke:ink,"stroke-width":2});
      move(joint,[{opacity:1},{opacity:0}],{duration:590,easing:"ease-in"});
      text(link,170,99,"×",22,clay,700);
      text(link,70,74,labels[0],15);
      text(link,270,74,labels[2],15);
      text(link,70,119,labels[1],13,clay);
      text(link,270,119,labels[3],13,clay);
      return;
    }
    if(labels.length%2){
      const block=svg(root,"g");
      box(block,21,57,298,85,true);
      labels.forEach((label,i)=>text(block,170,80+i*22,label,14,i===0?clay:ink));
      reveal(block);
      return;
    }
    if(state==="fallen"){
      for(let i=0;i<2;i++){
        const x=22+i*152;
        const person=svg(root,"g",{"data-nanyuan-portrait":i?"zhao":"tong"});
        box(person,x,61,145,64,true);
        const crop=svg(person,"svg",{x:x+7,y:72,width:41,height:41,viewBox:(i*96)+" 0 96 96"});
        svg(crop,"image",{href:"assets/tour/portraits/republic-nanyuan.svg?v=1",width:384,height:96});
        text(person,x+94,85,labels[i*2],16,ink,700);
        text(person,x+94,107,labels[i*2+1],12);
        reveal(person,i*150);
      }
      text(root,170,146,"肖像为身份示意 · 当日均未回城",13);
      return;
    }
    const count=labels.length/2;
    const width=count===3?96:140;
    for(let i=0;i<count;i++){
      const x=count===3?64+i*106:89+i*162;
      const step=svg(root,"g",{"data-nanyuan-step":i});
      box(step,x-width/2,61,width,62,i%2===0);
      text(step,x,86,labels[i*2],count===3?13:15,i===0?clay:ink,700);
      text(step,x,108,labels[i*2+1],13);
      reveal(step,i*140);
    }
    if(["rejoin","withdraw","next"].includes(state))text(root,170,100,"→",17,clay,700);
    if(state==="withdraw")text(root,170,145,"由南苑往北 · 地图虚线只示方向",13);
  }

  window.tourNanyuanStage={
    cards:Object.fromEntries(Object.keys(cards).map(state=>[state,[state,"","",""]])),
    draw,
  };
})();
