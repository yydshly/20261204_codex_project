(() => {
  const cards={
    previous:["paper","上一回 · 上海","离境通知和船票","往西南看，到了江西吉安","paper"],
    "old-mound":["paper","东固 · 六渡村一带","有一座墓没有写名字","点位只标村域","mound"],
    huang:["paper","1931年9月15日 · 六渡坳一带","黄公略率红三军转移","遇袭牺牲，确址未标","hills"],
    secret:["paper","六渡村 · 黄家口述","高春秀接下托付","自家备用墓穴，位置留在家中","mound"],
    care:["paper","据黄富财回忆 · 三代照看","除草，垒石作记号","原墓外观和位置从略","care"],
    "leave-clear":["paper","据黄富财回忆 · 后山种茶","黄以清请人给墓留开位置","保住原来的地方","care"],
    generations:["paper","六渡村 · 一个地点传了三代","高春秀、黄以清、黄富财","黄以清2015年交给儿子","generations"],
    contact:["paper","2021年起 · 寻访旧墓","李周源替两边联系","找墓的家属和守墓的黄家","contact"],
    find:["paper","2022年7月 · 六渡村一带","黄富财带张忠到旧墓","带路范围只示到村域","mound"],
    "verify-huang":["paper","东固 · 发掘及身份确认","旧墓线索 → 样本比对 → 专家论证","确认身份与迁葬分开","verify"],
    burial:["paper","2024年9月25日 · 东固","黄公略迁葬烈士陵园","陵园按东固集镇一带定位","burial"],
    flowers:["paper","2025年清明 · 东固革命烈士陵园","黄富财与张忠夫妇一起祭扫","这是正式安葬后的首个清明","flowers"],
    thanks:["paper","2025年清明 · 黄公略外孙张忠",undefined,undefined,"quote"],
    "last-letter":["paper","另一段寻找 · 据陈虎山回忆","最后一封信从海南寄来","陈曾吉的家在吉林延吉","letter"],
    word:["paper","1950年 · 朝鲜战场","陈家收到牺牲消息","据家人回忆，消息由五叔捎回","letter"],
    return:["paper","2014年 · 沈阳","首批在韩烈士遗骸归国","当时还有名字要确认","return"],
    seal:["paper","归国烈士遗物 · 印章示意","印章上有「陈曾吉」","这枚印章提供了寻亲线索","seal"],
    samples:["paper","2019年8月 · 郑州","陈虎山、陈美善父女提供样本","再与遗骸样本做亲缘比对","verifyChen"],
    match:["paper","2019年 · 陈曾吉身份确认","022号棺椁对应陈曾吉","按姓名、档案与亲缘比对确认","match"],
    "name-wall":["paper","2019年9月29日 · 沈阳","陈曾吉","陈虎山在英名墙上认出了名字","wall"],
    salute:["paper","2019年9月29日 · 沈阳","陈虎山带来兄长的照片","在英名墙前敬礼、放下花束","flowers"],
    certificate:["paper","2019年沈阳认亲 · 许玉忠等","亲属收到亲缘鉴定证书","证书为版式示意","paper"],
    "old-place":["paper","辽宁朝阳 / 阜新 · 寻访文显明","查清原籍是阜新的双城子村","记者、志愿者和村里人接力","contact"],
    compare:["paper","阜新 · 籍贯 / 广西柳州 · 安葬","迁葬后，重新核对地址","依据家属回忆与陵园资料","compare"],
    memory:["paper","江西东固 / 辽宁沈阳","记住地点，认回名字","线索和身份都有记录可循","compare"],
    next:["paper","下一篇 · 两处朝鲜战场","杨根思和邱少云","由沈阳抗美援朝烈士陵园接入","wallNext"],
  };
  function draw({panel,state,title,detail,text,svg,move}){
    const ink="#2a483b", rust="#995539", tea="#e1cf9d", white="#fff6df", stone="#6a7866",
      soil="#a48255", water="#4d7786";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const shape=(group,d,stroke=ink,fill="none",w=1.6)=>svg(group,"path",{
      d,stroke,fill,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const path=(d,stroke,fill,w)=>shape(g,d,stroke,fill,w);
    const rect=(group,x,y,width,height,fill=white,stroke=soil,rx=2)=>svg(group,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(group,cx,cy,r,fill)=>svg(group,"circle",{cx,cy,r,fill});
    const glyph=(x,y,value,style="detail")=>{
      const node=svg(g,"text",{x,y,class:"tour-tomb-"+style}); node.textContent=value; return node;
    };
    const enter=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:420,fill:"both"});
    const lift=(node,x,y,delay=0)=>move(node,[{opacity:0,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{delay,duration:680,easing:"ease-out",fill:"both"});
    const arrow=(x,y,to)=>path(`M${x} ${y}h${to-x}m-6-5 6 5-6 5`,water);
    function mound(){
      path("M17 119q26-32 47-32t53 32Z",soil,tea,1.4);
      path("M16 120h101m-94 5h85",stone,"none",1.4);
      const marker=svg(g,"g",{});
      shape(marker,"M56 114v-21q10-11 20 0v21Z",soil,stone);
      return marker;
    }
    function flowers(x,y){
      const cluster=svg(g,"g",{});
      shape(cluster,`M${x-14} ${y-20}l22 19 14-28m-14 26-2-35m8 28 10-7`,stone,"none",1.7);
      for(const [i,[dx,dy]] of [[-14,-20],[6,-38],[22,-29],[26,-16]].entries()){
        enter(dot(cluster,x+dx,y+dy,4.3,i%2?tea:rust),i*85);
      }
      return cluster;
    }
    function sheet(x,y,w=54,h=64){
      const paper=svg(g,"g",{});
      rect(paper,x,y,w,h,white,soil);
      for(let i=0;i<4;i++)shape(paper,`M${x+7} ${y+15+i*8}h${w-15-i%2*6}`,soil,"none",1.1);
      return paper;
    }
    function person(x,y,color){
      const figure=svg(g,"g",{});
      dot(figure,x,y-15,5.3,ink);
      shape(figure,`M${x-9} ${y+10}q-1-15 5-16h8q6 1 5 16Z`,ink,color);
      return figure;
    }
    if(state==="thanks"){
      const quote=text||"";
      const split=10;
      rect(g,20,48,300,105,white,soil);
      [quote.slice(0,split),quote.slice(split)].filter(Boolean).forEach((line,i)=>enter(glyph(170,80+i*27,line,"quote"),i*180));
      glyph(170,137,"据央视新闻客户端采访","cite");
      return;
    }
    if(state==="generations"){
      arrow(86,82,141); arrow(197,82,251);
      const group=[["高春秀","祖母",rust],["黄以清","父亲",water],["黄富财","儿子",stone]];
      group.forEach(([name,role,color],i)=>{
        const x=53+i*116;
        enter(rect(g,x-28,45,56,71,white,soil),i*230);
        enter(person(x,80,color),i*230);
        enter(glyph(x,108,name,"center"),i*230);
        glyph(x,139,role,"small-center");
      });
      return;
    }
    if(state==="verify-huang"||state==="samples"||state==="match"){
      const texts=state==="verify-huang"?["旧墓线索","亲缘比对","专家论证"]:
        state==="match"?["印章姓名","亲缘比对","022号陈曾吉"]:["家属样本","遗骸样本","亲缘比对"];
      arrow(102,82,127); arrow(213,82,237);
      texts.forEach((value,i)=>{
        const x=20+i*110;
        enter(rect(g,x,60,83,43,i===2?tea:white,soil),i*260);
        enter(glyph(x+41.5,86,value,"center"),i*260);
      });
      if(state==="verify-huang")glyph(170,130,"身份确认后迁葬 · 东固","cite");
      else if(state==="match")glyph(170,130,"2019年 · 核对身份和家属","cite");
      else glyph(170,130,"不在此展示个人样本数据","cite");
      return;
    }
    switch(state){
      case "old-mound":
      case "secret":
      case "find":
        enter(mound(),160);
        break;
      case "care":
      case "leave-clear":
        mound();
        for(let i=0;i<5;i++)path(`M${27+i*17} 113l-3-9m3 9 3-7`,stone,"none",1.3);
        lift(rect(g,54,104,15,7,tea,soil,3),-24,-16,80);
        lift(rect(g,65,109,18,7,tea,soil,3),24,-18,290);
        break;
      case "huang":
        enter(path("M17 123l34-45 18 13 25-35 32 67Z",soil,tea));
        path("M17 123h109",stone);
        break;
      case "contact":
      case "old-place":
        lift(person(37,97,stone),-12,4);
        lift(person(99,97,rust),12,4,250);
        arrow(50,91,86);
        break;
      case "burial":
      case "flowers":
      case "salute":
        rect(g,28,112,76,13,tea,soil);
        rect(g,45,61,39,51,stone,soil);
        path("M56 77h16m-16 8h16m-16 8h16",white,"none",1.1);
        lift(flowers(100,120),10,14,170);
        break;
      case "last-letter":
      case "word":
        lift(sheet(45,49,68,69),-15,0);
        rect(g,22,83,78,45,tea);
        path("M22 84l39 27 39-27m-78 42 26-22m52 22-26-22",soil);
        break;
      case "return":
        rect(g,21,84,98,41,tea,soil);
        path("M19 84l14-17h75l12 17m-84 0v41m70-41v41",stone);
        break;
      case "seal":
        enter(rect(g,40,61,50,61,tea,soil,7));
        rect(g,47,68,36,47,white,rust,1);
        glyph(65,84,"陈","seal");
        glyph(65,99,"曾","seal");
        glyph(65,113,"吉","seal");
        break;
      case "name-wall":
      case "wallNext":
        rect(g,24,60,96,64,stone,soil);
        path("M28 70h88m-88 35h88m-62-40v53m31-53v53",ink);
        enter(rect(g,34,86,78,21,white,soil),215);
        glyph(73,101,state==="name-wall"?"陈曾吉":"英名墙","small-center");
        break;
      case "compare":
      case "memory":
        lift(sheet(25,66,41,54),-10,0);
        lift(sheet(73,59,44,54),10,0,180);
        break;
      default:
        lift(sheet(33,56,69,76),-11,0);
    }
    glyph(133,77,title,"title");
    glyph(133,105,detail);
  }
  window.tourTombKeepersStage={cards,draw};
})();
