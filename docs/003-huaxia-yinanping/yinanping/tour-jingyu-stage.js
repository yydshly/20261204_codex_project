(() => {
  // The only photographs are the archive cover and the same-model harmonica.
  // Keep the three estimates separate from the recollections about individual soldiers.
  const cards={
    album:["paper","畹町 · 上一篇","六人合影里的父亲","叶晓东找到了陈团圆","album"],
    county:["paper","吉林东南 · 长白山西侧","濛江在东北","今天的靖宇县","north"],
    book:["paper","1940年2月","随身的一本笔记","战士的伤病也记在里面","book"],
    invasion:["paper","1931年9月","沈阳，九一八事变","日军接着占领长春","cities"],
    puppet:["paper","沦陷后的长春","伪满洲国的都城","日本扶植的政权","cities"],
    resist:["paper","东北抗日联军","城市沦陷以后","各地队伍坚持游击","patrol"],
    command:["paper","1936年 · 第一路军","总司令兼政治委员","马尚德改名杨靖宇","patrol"],
    base:["paper","老岭山区","林间的营地","还有一所临时医院","lodge"],
    crop:["paper","营地周围","种粮，也种菜","分些粮给穷苦人家","corn"],
    village:["paper","长岗村 · 认干亲","王传圣认了干妈","村里的一位老大娘","house"],
    contact:["paper","山里和山下","大娘家成了联络站","战士们在这里落脚","home"],
    withdraw:["paper","1938年秋 · 撤离老岭","分批转往北边山区","濛江是去向之一","part"],
    siege:["paper","1939年10月起","日军集中围攻","第一路军处境艰难","forest"],
    hamlet:["paper","黄生发回忆","村子被烧","百姓被赶进大屯","hamlet"],
    scatter:["paper","黄生发回忆","分成小队","分散到各处山林","scatter"],
    supply:["paper","冬天的林子","山下有人看管","买粮也难了","forest"],
    meet:["paper","从桦甸往南","濛江东北的那尔轰","准备和各支队伍会合","forest"],
    divide:["paper","1940年初 · 分兵","警卫旅主力向北","转往桦甸方向","part"],
    stay:["paper","濛江和辉南之间","杨靖宇留下","带少数人在山里转战","stay"],
    report:["paper","日伪《讨伐旬报》","两份报告","三次交战时的估计","book"],
    count1:["paper","1月21日 · 马架子以东","约二百人","当时报告的估计","counts"],
    count2:["paper","2月1日 · 五斤顶子北麓","约一百人","另一次交战的估计","counts"],
    count3:["paper","2月7日 · 五斤顶子以东","约四十人","当时报告的估计","counts"],
    estimate:["paper","三次记录 · 各有时地","队伍也在分散","相差的人数不能算战损","counts"],
    intended:["paper","黄生发回忆 · 原定方向","穿过濛江以东的林子","想和其他部队联络","east"],
    blocked:["paper","没能走完的路","途中又陷入包围","不推定遇敌的地点","east"],
    ration:["paper","黄生发回忆","一块苞米干粮","本想留给司令","bread"],
    pan:["paper","没锅怎么煮","捡到一片破铁锅","先把铁锈擦掉","pan"],
    soup:["paper","林子里的一顿饭","化雪，掰碎干粮","煮成稀汤","pan"],
    spoon:["paper","十几个人分一锅汤","轮用一把小铜勺","杨靖宇喝了两勺","pan"],
    pass:["paper","下一口给谁","勺子递给交通员","他带着伤","pan"],
    shelter:["paper","交通员走不动了","在隐蔽处搭棚","先安顿受伤的战士","shelter"],
    descent:["paper","黄生发回忆 · 另一次","两名战士下山","向伐木工人买粮","down"],
    grain:["paper","工人们凑了几十斤","苞米干粮、高粱饼","带回去给山里的人","bread"],
    coat:["paper","伐木工人的顾虑","旧羊皮袄脱下了","回去可能被盘问","coat"],
    payment:["paper","黄生发回忆","袄子收下了","硬塞给工人十来块钱","coat"],
    warm:["paper","回到山里","司令想留给伤员","黄生发给司令披上了","coat"],
    small:["paper","1940年2月中旬","杨靖宇和身边六人","其中四人带伤","people"],
    injured:["paper","先送走伤员","黄生发等四人转移","身边留两名警卫员","people"],
    forage:["paper","2月18日 · 大东沟屯附近","两名警卫员外出","去找吃的","people"],
    loss:["paper","没能回来的两人","警卫员遇敌牺牲","杨靖宇等不到他们了","people"],
    guards:["paper","据上海党史网刊文","朱文范、聂东华","大东沟屯附近牺牲","names"],
    alone:["paper","2月18日至23日","最后五天","独自在山里","people"],
    ridge:["paper","按吉林记述 · 只示先后","独自翻过赤柏松岗","山中走法不详","trail"],
    arrival:["paper","2月22日 · 只示先后","到三道崴子","在濛江县城的西南边","trail"],
    date:["paper","1940年2月23日","三道崴子一带","日伪军警通报所记","forest"],
    notice:["paper","当天下午三点左右","有人告密","日伪军警追来","clock"],
    river:["paper","濛江县境内","三道濛江河","追击到这里","river"],
    distance:["paper","从县城看方位","西南约五公里","按通报标示大致范围","southwest"],
    refuse:["paper","只剩一个人","断粮、生病","杨靖宇拒绝投降","stay"],
    end:["paper","1940年2月23日","下午四点半","杨靖宇在战斗中牺牲","clock"],
    continue:["paper","杨靖宇牺牲以后","魏拯民接着带队","第一路军继续抗日","patrol"],
    translate:["paper","1940年3月","日伪方面翻译笔记","日文译档发往各县","book"],
    files:["paper","伪柳河县警务科","工资表、请假条","夹着笔记本的一份译文","files"],
    diary:["paper","通化市档案馆 · 2025年公布","笔记本日文译档","资料照片所见为封面","diary"],
    pages:["paper","十二页日文译文","联络、伤病、衣粮","译档记录的内容","diary"],
    harmonica:["paper","通化 · 纪念馆展品","同款口琴","原件下落不明","harmonica"],
    music:["paper","纪念馆讲述","杨靖宇指挥演奏","口琴队和战士们","music"],
    cup:["paper","战士们合唱","有人拿筷子","有人敲茶缸","music"],
    lyrics:["paper","杨靖宇作词","第一路军军歌","听开头的两句","music"],
    song:["paper","第一路军军歌 · 节录朗读",undefined,undefined,"music"],
    oldname:["paper","再看吉林东南","地图上的濛江","今天叫什么","forest"],
    newname:["paper","1946年2月","濛江改名靖宇","县名纪念杨靖宇","book"],
    classroom:["paper","2025年7月 · 靖宇县","杨靖宇小学","四年级二班唱起军歌","class"],
    letter:["paper","下一篇 · 1940年5月","转往湖北宜城","张自忠渡河前的信","letter"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-jy-"+style);
    const run=(node,frames,duration=1300,delay=0)=>move(node,frames,{duration,delay,easing:"ease-in-out"});
    const slide=(node,dx,dy=0,ms,delay)=>run(node,[{transform:"translate("+dx+"px,"+dy+"px)"},{transform:"translate(0,0)"}],ms,delay);
    // Fixed positions and cue-relative movements live on separate SVG groups.
    function group(x,y,s,draw){
      const parent=g;
      const layer=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+s+")"});
      g=svg(layer,"g");
      const node=g;
      draw();g=parent;
      return node;
    }

    function person(x,y,coat=jade,scale=1){
      return group(x,y,scale,()=>{
        line("M-2 -9L-5 0M2 -9L6 0",ink,3);
        line("M-6 -9L-4 -21H4L6 -9Z",coat,2,coat);
        dot(0,-27,4.3,ink);line("M-5 -28H6",coat,2.5);
      });
    }

    const motif=cards[state][4];
    const pine=(x,y,s=1,color=jade)=>group(x,y,s,()=>{
      line("M0 -6V1",ink,2);
      line("M0 -40L-9 -24H-5L-13 -14H-7L-16 -5H16L7 -14H13L5 -24H9Z",color,1,color);
      line("M-10 -15L0 -19L10 -15",paper,1);
    });
    function ground(){
      line("M14 114Q43 80 120 111M30 118Q83 110 124 121",sand);
      pine(28,102,1.14);pine(52,98,.74,blue);pine(109,103,1.38);
    }
    function house(x,y,s){
      group(x,y,s,()=>{
        rect(-19,-25,38,25,light,ink);
        line("M-25 -24L0 -41L25 -24Z",ink,2,red);
        rect(-6,-18,11,18,ink);rect(8,-18,7,9,paper,sand);
      });
    }
    function sheet(x,y,color){
      rect(x,y,49,60,paper,ink);
      line("M"+(x+6)+" "+(y+8)+"h23",color,3);
      for(let i=0;i<5;i++)line("M"+(x+6)+" "+(y+17+i*8)+"h"+(i===4?22:36),sand,1);
    }
    function spoon(x,y){
      return group(x,y,1,()=>{
        line("M0 0L37 -14","#86542d",5);line("M0 0L37 -14",light,2);
        svg(g,"ellipse",{cx:0,cy:0,rx:10,ry:5,fill:sand,stroke:ink});
      });
    }
    line("M135 47V131","#c9b48e",1);
    switch(motif){
      case "album":
        rect(16,52,106,72,ink);rect(21,57,96,62,paper);
        for(let n=0;n<6;n++){
          const x=36+(n%3)*31,y=n<3?73:98,color=n===2?red:jade;
          dot(x,y-4,6,color);rect(x-10,y+4,20,10,color,"none",5);
        }break;
      case "north":case "southwest":{
        const back=motif==="southwest";
        line("M30 113L107 59"+(back?"M29 96L30 113L49 114":"L89 59M107 59L106 77"),jade,2);
        dot(back?30:107,back?113:59,4,red);text(39,82,back?"西南":"畹町");text(101,96,back?"县城":"东北");break;
      }
      case "book":case "files":
        if(motif==="files"){sheet(24,60,sand);sheet(43,54,blue);}
        else {rect(33,50,60,79,jade,ink);rect(39,50,4,79,sand);}
        slide(group(0,0,1,()=>sheet(56,63,red)),17,-9,780);break;
      case "cities":
        house(41,118,1);house(91,92,1.1);
        if(state==="puppet")text(90,113,"长春");
        else text(41,66,"沈阳");
        break;
      case "patrol":case "forest":case "lodge":case "stay":
        ground();
        if(motif==="lodge")house(77,111,1.19);
        if(motif==="patrol")for(let i=0;i<3;i++)person(56+i*19,117-i*4,i?ink:red,1);
        if(motif==="stay")person(71,114,red,1.24);
        break;
      case "corn":
        for(let i=0;i<3;i++)slide(group(33+i*34,120,1,()=>{
          line("M0 0V-61M0 -11Q-22 -25 -15 -36Q-2 -30 0 -11M0 -28Q2 -50 15 -50Q15 -33 0 -28",jade,2,jade);
          line("M0 -14Q-2 -43 11 -43Q15 -21 0 -14",sand,1.5,light);
        }),0,8,680,i*110);break;
      case "house":case "home":case "hamlet":
        if(motif==="hamlet"){
          house(31,91,.7);house(65,91,.7);house(99,91,.7);
          for(let i=0;i<4;i++)slide(person(45+i*15,125,sand,.8),i<2?-18:18,0,1100);
        }else{
          pine(28,100,1.1);house(58,111,1.28);person(81,120,red,.98);
          slide(person(105,117,jade,1),motif==="home"?14:0,0,880);
        }break;
      case "scatter":
        ground();
        for(let i=0;i<3;i++)slide(person(36+i*32,118,i?jade:red,.84),32-i*32,0,980);
        break;
      case "east":
        pine(26,101,.87);pine(59,79,.67,blue);pine(103,93,1);
        line("M22 106H114",sand,1.5,"none",{"stroke-dasharray":"4 4"});
        line("M104 101L114 106L104 111",jade);
        text(110,126,"东");
        slide(dot(65,106,4,red),state==="intended"?-42:0,0,1400);
        if(state==="blocked")svg(g,"circle",{cx:65,cy:106,r:16,fill:"none",stroke:red,"stroke-width":2});
        break;
      case "shelter":
        pine(30,113,1.45);pine(107,110,1.12,blue);
        person(70,117,jade,.79);
        line("M39 118L68 70L101 118M32 117H110",ink,3);
        line("M38 113L68 67L97 109",sand,6);break;
      case "part":
        pine(28,105,1.13);pine(107,110,.93,blue);
        person(52,118,red);
        for(let i=0;i<3;i++)slide(person(57+i*16,79,ink,.79),0,32,1400,i*100);
        line("M40 84V55L35 61M40 55L45 61",blue,2);break;
      case "counts":{
        const visible=state==="count1"?1:state==="count2"?2:3;
        const h=[40,20,8];
        line("M16 106H125",sand);
        for(let i=0;i<visible;i++){
          const x=34+i*35;
          rect(x-10,106-h[i],20,h[i],i===visible-1?red:jade);
          text(x,101-h[i],["约200","约100","约40"][i]);
          text(x,122,["1.21","2.1","2.7"][i]);
        }break;
      }
      case "bread":
        line("M27 97Q29 61 63 65Q97 65 107 96Q104 112 57 108Q29 107 27 97",sand,2,"#e6b459");
        for(let i=0;i<4;i++)dot(43+i*12,85+(i%2)*9,1.7,sand);
        if(state==="grain")line("M55 108Q53 85 93 89Q119 89 119 106Q111 124 70 119Z",ink,1.5,"#b77050");
        break;
      case "pan":
        line("M21 85L32 94L42 90L53 94L117 85Q111 124 73 125Q35 125 21 85",ink,2,blue);
        if(state!=="pan"){
          line("M35 96Q65 88 108 93Q65 106 35 96",paper,2,paper);
          for(let i=0;i<6;i++)slide(dot(43+i*11,95-i%2*3,2.7,sand),0,state==="soup"?-31:0,650,i*80);
        }
        if(state==="soup")line("M33 65h21M44 54v22M36 57l16 16M36 73l16 -16",blue,2);
        if(state==="spoon")slide(spoon(63,75),0,11,780);
        if(state==="pass")slide(spoon(76,71),-36,0,1020);
        break;
      case "down":
        line("M19 63L99 119H123",sand,2);pine(28,73,.8);house(108,118,.73);
        for(let i=0;i<2;i++)slide(person(60+i*18,89+i*12,i?ink:jade,.87),-24,-15,1000,i*210);break;
      case "coat":
        if(state==="warm")person(67,125,ink,2.33);
        slide(group(0,0,1,()=>{
          line("M47 63L58 58L67 68L77 58L87 63L113 89L102 99L87 86V121H47V86L32 99L21 89Z",ink,1.6,"#b78a51");
          line("M56 61L67 75L79 61M67 75V118M49 117H86",paper,4);
          for(let i=0;i<3;i++)line("M62 "+(81+i*10)+"h10",ink,2);
        }),state==="warm"?14:0,state==="warm"?-13:0,780);
        if(state==="payment")rect(82,104,36,18,paper,jade);
        break;
      case "people":{
        const departing=state!=="small";
        const missing=state==="alone"||state==="loss";
        if(state==="alone"){ground();person(69,116,red,1.16);break;}
        person(67,86,red,1.12);
        if(!missing)for(let i=0;i<2;i++)slide(person(44+46*i,87,jade,.87),0,state==="forage"?-12:0,900);
        if(!departing || state==="injured"){
          for(let i=0;i<4;i++)slide(person(32+i*19,122,blue,.82),departing?20:0,0,1100);
          if(departing)line("M116 108H99L105 103M99 108L105 113",blue,2);
        }else text(68,115,missing?"两人牺牲":"两人外出");
        break;
      }
      case "names":
        person(52,109,ink,1.54);person(85,109,ink,1.54);
        line("M32 114H105",sand);break;
      case "trail":
        line("M26 56V118",sand,1.6,"none",{"stroke-dasharray":"3 3"});
        ["濛江一带","赤柏松岗","三道崴子"].forEach((place,i)=>{
          if(i===2&&state==="ridge")return;
          dot(26,56+i*31,4,i===(state==="ridge"?1:2)?red:jade);
          text(77,60+i*31,place);
        });break;
      case "clock":
        dot(68,87,39,ink);dot(68,87,36,paper);
        for(let i=0;i<12;i++)dot(68+30*Math.sin(i*Math.PI/6),87-30*Math.cos(i*Math.PI/6),1.6,sand);
        line(state==="notice"?"M68 61V87H87":"M68 113V87L82 101",ink,3);dot(68,87,3,red);break;
      case "river":
        pine(31,87);pine(52,89,.74,blue);pine(109,114,1.03);
        for(let i=0;i<3;i++)line("M14 "+(96+i*5)+"Q61 "+(107+i*5)+" 80 "+(71+i*5)+"L117 "+(54+i*5),blue,1.5);break;
      case "diary":case "harmonica":
        svg(g,"image",{href:"assets/tour/sources/jingyu-"+motif+".webp",x:12,y:44,width:115,height:88,preserveAspectRatio:"xMidYMid meet"});break;
      case "music":
        if(state==="cup"){
          line("M87 87Q113 84 108 96Q105 110 87 111",ink,3);
          rect(37,80,53,44,paper,blue,4);rect(35,78,57,5,blue);
          slide(line("M20 57L67 78M21 49L72 76",sand,3),0,-5,480);
        }else{
          rect(22,72,96,34,sand,ink,4);rect(24,77,92,24,paper,ink);
          for(let i=0;i<10;i++)rect(28+i*8.8,82,6,14,ink);
        }break;
      case "class":
        rect(19,50,99,46,jade,ink);
        for(let i=0;i<4;i++){person(37+21*i,124,i%2?blue:red,.95);rect(29+i*21,109,16,10,paper,sand);}
        break;
      case "letter":
        slide(group(0,0,1,()=>{
          rect(25,58,89,59,paper,ink);line("M25 58L70 93L114 58M25 116L58 84M114 116L82 84",sand);
        }),10,-7,930);break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourJingyuStage={cards,draw};
})();
