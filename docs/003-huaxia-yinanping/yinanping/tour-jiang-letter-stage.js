(() => {
  const cards={
    cart:["paper","上一回 · 赣榆","一辆支前的独轮车","从留下的东西，到留下的字","cart"],
    rivers:["paper","重庆主城 · 两江会合","长江和嘉陵江","歌乐山在城西","rivers"],
    "first-letter":["paper","重庆 · 歌乐山","写信的人叫江竹筠","信里惦记着留在城里的孩子","letter"],
    school:["paper","1944年 · 成都四川大学","登记的姓名是江志炜","她在这里读书","school"],
    registration:["paper","四川大学 · 学籍档案","《学生入学登记表》","学校保存有她填过的原表","paper"],
    work:["paper","由成都回到重庆","江竹筠继续做地下工作","地图只示两地的方位","way"],
    east:["paper","1947年秋 · 下川东","沿长江向东工作","万县与奉节作为区域参照","way"],
    child:["paper","重庆 · 谭正伦与彭云","孩子留在城里","谭正伦接过照料的事","family"],
    peng:["paper","1948年初 · 下川东","彭咏梧牺牲","江竹筠后来继续做联络","quiet"],
    home:["paper","1948年初 · 重庆","江竹筠回城看望彭云","孩子随后继续由亲人照顾","family"],
    li:["paper","1948年6月 · 万县转押","同批有李青林","她是万县县委副书记","family"],
    boat:["paper","万县 → 重庆 · 转押方向","从万县逆长江而上","按今江道示意","boat"],
    cell:["paper","重庆歌乐山 · 渣滓洞","这里是关押的地方","也是后来写家书的地方","cell"],
    limited:["paper","渣滓洞 · 与外面隔开","消息能出去的机会很少","等一次有人的接应","cell"],
    "letter-photo":["paper","1949年8月 · 狱中家书","落款八月二十六日","江竹筠写给谭竹安","photo"],
    ink:["paper","根据博物馆的记述","竹签写字，棉灰作墨","书写用具为示意","ink"],
    cost:["paper","家书 · 「幺姐」就是谭正伦","在重庆，就不用送托儿所","孩子怎样安顿、怎样教养","family"],
    quote:["paper","托孤信节录 · 据新华社释文",undefined,undefined,"quote"],
    fold:["paper","从渣滓洞带出去","写完的信先收好","等有人能离开监狱","fold"],
    pass:["paper","曾紫霞 · 江竹筠的难友","出狱时帮忙带信","据新华社采访记录","pass"],
    received:["paper","谭竹安 · 信的收件人","信到了谭竹安手里","交信的具体地点未详","pass"],
    "family-chain":["paper","这一张纸经过三个人","","","chain"],
    nov14:["paper","1949年11月14日","重庆尚未解放","江竹筠被带离监狱","date"],
    sites:["paper","重庆歌乐山 · 两处相关地点","关在渣滓洞，遇难于岚垭","地图只示地点，不画押送细路","sites"],
    absence:["paper","电台岚垭 · 1949年11月14日","江竹筠与李青林同日遇害","没能再见到彭云","quiet"],
    nov30:["paper","1949年11月30日","重庆解放","亲友开始去寻找在押的人","date"],
    search:["paper","重庆解放后 · 家人记述","谭正伦背着彭云寻找","江竹筠没有回来","search"],
    grow:["paper","谭正伦与彭云 · 家人回忆","彭云在重庆长大","长大后仍称她为大妈","school"],
    archive:["paper","重庆中国三峡博物馆","谭竹安捐出了家书","今天可以查馆藏","archive"],
    books:["paper","1961年 · 《红岩》出版","亲历者后来写成小说","作品角色与历史人物分开看","books"],
    adaptation:["paper","小说出版以后","电影和歌剧先后改编","《烈火中永生》《江姐》","film"],
    next:["paper","下一篇 · 1950年无锡","阿炳的六首录音","从纸上的话转到留住的声音","erhu"],
  };
  function draw({panel,state,title,detail,text:quote,svg,move}){
    const ink="#254139", rust="#914d38", jade="#55766a", water="#4e7985", amber="#9b794e", cream="#fff7e3", wheat="#e6d0a8";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const path=(d,stroke=ink,fill="none",w=1.65)=>svg(g,"path",{d,stroke,fill,
      "stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round"});
    const rect=(x,y,width,height,fill=wheat,stroke=amber,rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill=ink,stroke="none")=>svg(g,"circle",{cx,cy,r,fill,stroke});
    function label(x,y,value,kind){
      const node=svg(g,"text",{x,y,class:"tour-jz-"+kind});
      node.textContent=value;
      return node;
    }
    const fade=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:430,fill:"both"});
    const drawLine=(node,length,delay=0)=>move(node,[{strokeDasharray:"0 "+length},{strokeDasharray:length+" 0"}],{delay,duration:650});
    const slide=(node,dx)=>move(node,[{transform:"translateX("+dx+"px)"},{transform:"translateX(0)"}],
      {duration:1250,easing:"ease-in-out"});
    function sheet(x,y,w,h){
      rect(x,y,w,h,cream,amber);
      for(let i=0;i<4;i++){
        const col=x+w-8-i*(w-15)/4;
        path("M"+col+" "+(y+7)+"v"+(h-13-(i%2)*5),amber,"none",1);
      }
    }
    function envelope(x,y,w,h){
      rect(x,y,w,h,cream,amber);
      return path("M"+x+" "+y+"l"+w/2+" "+h*.58+" "+w/2+"-"+h*.58,amber);
    }
    function person(x,y,color=jade){
      dot(x,y-13,5,ink);
      path("M"+(x-7)+" "+(y+9)+"l2-15q5-4 10 0l2 15Z",color,color);
    }
    if(state==="letter-photo"){
      rect(18,44,147,110,cream,amber);
      const img=svg(g,"image",{href:"assets/tour/sources/jiang-zhuyun-letter.webp",
        x:21,y:47,width:141,height:104,preserveAspectRatio:"xMidYMid meet"});
      fade(img);
      label(176,80,title,"title");
      label(176,108,"可放大对照家书书影","detail");
      label(169,166,"公版图版 · 清晰书影见馆藏","credit");
      return;
    }
    if(state==="quote"){
      const start=quote.indexOf("，")+1;
      path("M30 47H309",amber);
      [quote.slice(0,start),quote.slice(start)].forEach((line,i)=>fade(label(170,80+i*29,line,"quote"),i*180));
      return;
    }
    if(state==="family-chain"){
      const chain=[["江竹筠","写信"],["曾紫霞","带出"],["谭竹安","收存"]];
      panel.setAttribute("aria-label","江竹筠写信，曾紫霞带出，谭竹安收存。");
      path("M87 79h62m-7-5 7 5-7 5m44-5h61m-7-5 7 5-7 5",jade,"none",2);
      chain.forEach(([name,role],i)=>{
        const x=64+i*105;
        fade(rect(x-32,61,64,33,cream,amber),i*180);
        fade(label(x,82,name,"name"),i*180);
        label(x,118,role,"chain-role");
      });
      return;
    }
    path("M138 46V129","#c6af89");
    switch(cards[state][4]){
      case "cart":
        dot(47,112,14,cream,ink);path("M25 91H99l24-16M30 89l5-15h52l9 17",jade,wheat);break;
      case "rivers":
        drawLine(path("M17 119Q44 121 69 98T119 76",water,"none",3),118);
        drawLine(path("M49 57Q40 82 69 98",water,"none",3),58,240);
        fade(dot(69,98,5,rust),480);break;
      case "letter":
        envelope(22,75,98,46);break;
      case "school":
        rect(30,82,82,40,cream);
        path("M18 84L70 58l54 26Z",ink,jade);
        rect(59,94,24,28,wheat);
        break;
      case "paper":
        sheet(38,58,63,70);break;
      case "way":
        path("M20 115Q53 112 78 94L114 72",jade,"none",2);
        path("M102 72h12l-5 11",jade);
        break;
      case "family":
        person(41,115,rust);person(74,117);person(110,119);break;
      case "quiet":
        fade(dot(70,94,7,rust));path("M28 119H112",amber);break;
      case "boat":
        drawLine(path("M22 116Q55 107 78 112T119 109",water,"none",2),103);
        slide(path("M36 89h69l-10 17H44Zm26-1V63l20 17H62Z",ink,wheat,2),18);
        break;
      case "cell":
        rect(35,63,72,62,wheat);
        rect(55,80,35,45,cream,ink,0);
        path("M62 80v45m9-45v45m8-45v45m8-45v45",jade);break;
      case "ink":
        sheet(63,76,53,52);
        path("M27 117l37-49",ink,"none",3);
        dot(24,121,4,rust);break;
      case "fold":
        fade(envelope(31,76,79,44));break;
      case "pass":
        person(27,114,rust);person(111,114);
        slide(rect(64,78,24,17,cream,amber),-28);break;
      case "date":
        rect(32,61,77,62,cream);
        rect(32,61,77,16,rust,rust);
        path("M48 92h43m-43 11h33",jade);
        break;
      case "sites":
        path("M18 118l28-30 24 18 27-32 23 44Z",jade,wheat);
        dot(44,92,4,jade);dot(96,77,5,rust);
        break;
      case "search":
        person(51,115);dot(66,96,3.8,rust);path("M55 98l11-3m18 21 28-26",jade);
        break;
      case "archive":
        rect(24,77,97,44,wheat);
        rect(18,69,108,13,jade,ink);
        rect(59,90,25,14,cream,amber);break;
      case "books":
        sheet(22,69,42,57);sheet(78,69,42,57);
        break;
      case "film":
        rect(21,68,98,58,cream,jade);
        path("M57 80l26 16-26 15Z",jade,wheat);
        break;
      case "erhu":
        path("M69 56v53m-9-47h18m-18 6h18",ink,"none",2.6);
        rect(57,108,26,17,wheat,ink);
        path("M36 116l69-36",rust,"none",2.5);
        break;
    }
    label(148,79,title,"title");
    label(148,105,detail,"detail");
  }
  window.tourJiangLetterStage={cards,draw};
})();
