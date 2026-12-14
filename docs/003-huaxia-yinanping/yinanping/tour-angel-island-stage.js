(() => {
  "use strict";

  const cards={
    period:["archive","旧金山湾 · 天使岛北岸","移民站跨过晚清、民国两个时期","1910年开站，1940年迁往旧金山市区。"],
    law:["archive","1882年起 · 排华制度","同是来到美国港口，能否入境取决于身份","中国劳工受排斥；部分其他身份可申请。"],
    review:["archive","天使岛 · 候审","问答需要和其他证词逐条对照","据美国国家公园管理局所述一般流程。"],
    outcomes:["archive","审理期间 · 几种不同去向","获准入境、继续申诉或被遣返","不同个案等候时间不同。"],
    leeReview:["archive","1939年 · 李女士的档案","证词有出入，个案转入申诉","档案记其在入境时以 Ngim Ah Oy 为名。"],
    letter:["paper","1939年 · 入境个案证物","一封写给申报父亲的信","美国国家档案馆 RG 85 · 档号 6587596。"],
    waiting:["archive","李女士的个案 · 天使岛","约二十个月","用月份格表示这一人的等候长度。"],
    deported:["archive","关于李女士的前后两次赴美","1940年被遣返，1947年再次赴美","她的回忆和卷宗同时留存。"],
    interview:["memory","当事人的后来口述","李女士讲起被拘留时的生活","Lee Puey You · 见谭碧芳整理。"],
    wood:["paper","天使岛 · 候审营房","把话留在木墙上","木板原刻痕可放大查看。"],
    unknown:["archive","墙上的声音与案卷里的姓名","诗作常可辨认，作者未必有名","不能据诗作判断某个人最后是否入境。"],
    preservation:["memory","1970年 · 从废弃营房重新找到诗","巡护员发现题刻，社区为营房争取保存","亚历山大·韦斯发现中文刻字。"],
    collect:["memory","后来整理为书 · 《Island》","把诗作和访问记录放在一起","麦礼谦、林小琴、谭碧芳整理。"],
    visit:["memory","今天 · 天使岛旧移民站","旧营房里还能看到木刻原迹","另有州立公园记录的诗歌诵读。"],
  };
  const groups={
    period:[["1910年","北岸移民站启用"],["1940年","停用并迁往市区"]],
    law:[["受到限制","中国劳工入境"],["资格例外","部分身份须提交证明"]],
    review:[["查文件","船上初查"],["问亲属","对照证词"],["作决定","入境或留置"]],
    outcomes:[["获准","登岸入境"],["等待","补证、申诉"],["拒绝","遣返"]],
    leeReview:[["到港","1939年4月"],["问话","前后三天"]],
    deported:[["1940年","遣返回香港"],["1947年","再次赴美"]],
    interview:[["当事人","Lee Puey You"],["材料","口述及移民个案文件"]],
    unknown:[["可知","有人写下离乡、焦虑"],["待考","不少写作者未署名"]],
    preservation:[["州立公园巡护员","重新看到木墙刻字"],["社区人士","共同争取保留旧营房"]],
    collect:[["诗作","辨字、整理"],["口述","访问曾在此候审的人"]],
    visit:[["现场","原址营房与刻痕"],["后续","诗歌诵读与出版"]],
  };
  const images={
    letter:["angel-island-lee-letter.webp","入境案证物原页","美国国家档案馆 · 6587596"],
    wood:["angel-island-poetry-wall.webp","旧营房木板上的中文刻字","Rhododendrites · CC BY-SA 4.0"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-angel-island-"+style);
    const shift=(node,x,y,delay=0,duration=650)=>move(node,[{opacity:.12,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration,delay,easing:"ease-out"});
    const sheet=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-angel-island-sheet"});
    text(art,17,59,title,"title");

    if(images[state]){
      const [file,label,description]=images[state];
      const item=svg(art,"g",{"data-angel-evidence":state});
      sheet(item,17,69,116,82);
      svg(item,"image",{x:22,y:72,width:106,height:76,href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet"});
      text(art,145,92,label,"label");
      text(art,145,115,description,"detail");
      text(art,145,137,"可打开原图","detail");
      shift(item,0,5);
      return;
    }
    if(state==="waiting"){
      const months=svg(art,"g",{"data-waiting-duration":"约20个月"});
      for(let month=0;month<20;month++){
        const x=18+month*15;
        const column=svg(months,"rect",{x,y:89,width:10,height:24,rx:1,class:"tour-angel-island-month"});
        shift(column,0,4,month*58,260);
      }
      text(art,17,136,detail,"detail");
      return;
    }
    const rows=groups[state];
    if(!rows)return;
    const width=rows.length===3?97:147;
    rows.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const row=svg(art,"g",{"data-angel-sign":label});
      sheet(row,x,72,width,53);
      text(row,x+8,92,label,"label");
      text(row,x+8,113,description,"detail");
      if(state==="review"&&index>0)path(row,"M"+(x-6)+" 101h5","tour-angel-island-rule");
      shift(row,0,5,index*150);
    });
    text(art,17,149,detail,"detail");
  }

  window.tourAngelIslandStage={cards,draw};
})();
