(() => {
  const cards = {
    notebook:["paper","吉林濛江 · 上一篇","随身的笔记","杨靖宇记下队伍的情况","paper"],
    turn:["paper","1940年5月 · 湖北","宜城在汉水边","襄河就是这一段汉水","turn"],
    why:["paper","去河东之前","张自忠写了信","为什么要自己过去","paper"],
    wuhan:["paper","1940年5月 · 湖北","武汉已被日军占领","沿江向西看宜昌","cities"],
    gorge:["paper","长江出入三峡","宜昌 · 水路门户","从这里向上游入川","gorge"],
    front:["paper","5月初 · 日军进攻","信阳、随县、钟祥","第五战区受到进攻","front"],
    zao:["paper","鄂北战事","先争枣阳","战火逼近襄河一带","cities"],
    defend:["paper","第五战区右翼","张自忠负责河防","第三十三集团军","banks"],
    office:["paper","1940年 · 汉水西岸","总部在快活铺一带","已经有部队在河东","banks"],
    mayone:["paper","5月1日 · 告全体官兵","有战事，自己过河","和部下同担风险","paper"],
    firstwords:["paper","5月1日 · 告官兵书节录",undefined,undefined,"paper"],
    north:["paper","5月初 · 汉水以东","河东已经接战","日军由钟祥方向北上","front"],
    maysix:["paper","5月6日 · 快活铺","张自忠致冯治安","给副总司令的亲笔信","archive"],
    reason:["paper","信中所说","要亲自去河东","为了战局和自己的责任","archive"],
    entrust:["paper","临行托付","公事私事","都请冯治安照应","archive"],
    lastwords:["paper","5月6日 · 致冯治安信节录",undefined,undefined,"archive"],
    han:["paper","宜城河段 · 放近看","襄河就是汉水","县城在河的西边","banks"],
    ferry:["paper","文献中的渡口","官庄或窑湾","地图只标宜城河段","banks"],
    boat:["paper","5月7日 · 方向示意","部队登船","过襄河，到东岸","cross"],
    toeast:["paper","到达河东","往北接应友军","向枣阳一带行动","north"],
    hill:["paper","5月16日 · 十里长山","南瓜店","在宜城的东北面","ridge"],
    closed:["paper","南瓜店 · 附近","陷入日军包围","张自忠和随行官兵","ridge"],
    stay:["paper","国史馆所刊家属纪实","少将参谋张敬","留在张自忠身边","men"],
    wait:["paper","5月16日","等不到援军","随行官兵仍在阵地","ridge"],
    fell:["paper","5月16日 · 南瓜店","张自忠牺牲","负伤后仍留在前线","quiet"],
    loss:["paper","南瓜店 · 伤亡","张敬战死","许多官兵未留下姓名","quiet"],
    village:["paper","峪山陈家集一带","马孝堂还活着","他是张自忠的副官","village"],
    wounded:["paper","5月 · 陈家集","马孝堂负了重伤","被村民发现","aid"],
    carry:["paper","村民相救","尚礼堂、王心角等","把马孝堂救了出来","aid"],
    radio:["paper","刘忠厚回忆","用电台向上报告","伤员随后送去抢救","radio"],
    aid:["paper","送走伤员","从村民到部队","接力救下一个人","aid"],
    retrieve:["paper","战后 · 南瓜店","黄维纲带队","寻回张自忠遗体","quiet"],
    farewell:["paper","5月 · 宜昌江边","军民护送灵柩","到码头登船","farewell"],
    upstream:["paper","宜昌到重庆","沿长江上溯","船入三峡往西","gorge"],
    grave:["paper","安葬 · 重庆北碚","梅花山","今日可见张自忠陵园","stone"],
    lost:["paper","1940年6月","宜昌失守","三峡东口的门户失守","gorge"],
    park:["paper","十里长山 · 今日","南瓜店纪念园","在宜城罗屋村","stone"],
    soldiers:["paper","与将军同难的官兵","同难官兵公墓","纪念同在南瓜店牺牲的人","stones"],
    next:["paper","下一篇 · 1941年9月","河北易县","往北看狼牙山","north"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-zz-"+style);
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


    const motif = cards[state][4];
    const water = () => {
      for (let index = 0; index < 3; index++) {
        line("M16 "+(85+index*11)+"q13 -6 26 0t26 0t26 0t26 0",blue,1.3);
      }
    };
    const hills = () => {
      line("M16 111L34 79L56 101L81 65L121 111Z",ink,1.5,light);
      line("M66 84L81 65L95 82M26 93L34 79L44 89",jade,1.3);
    };
    const document = () => {
      rect(32,52,74,77,paper,sand,3);
      rect(40,61,4,48,red);
      for (let offset = 0; offset < 5; offset++) line("M"+(53+9*offset)+" 62v"+(offset%2===0?54:42),sand,1.25);
    };
    const fold = () => {
      rect(22,65,91,54,paper,ink,3);
      line("M22 65L68 100L113 65M22 119L54 92M113 119L82 92",sand);
    };
    const imageCard = name => svg(g,"image",{
      href:"assets/tour/sources/zizhong-"+name+".webp",x:12,y:46,width:115,height:86,preserveAspectRatio:"xMidYMid meet",
    });
    const shelter = (x,y) => {
      rect(x-14,y-19,28,19,light,ink);
      line("M"+(x-19)+" "+(y-18)+"l19 -14l19 14Z",ink,1.5,jade);
      rect(x-4,y-12,8,12,ink);
    };
    const memorial = (x,y) => {
      rect(x-17,y-5,34,5,sand,ink);
      line("M"+(x-11)+" "+(y-5)+"v-37q11 -15 22 0v37Z",ink,1.5,light);
      line("M"+x+" "+(y-36)+"v24",jade);
    };
    if (state === "lastwords") {
      imageCard("feng-letter");
      line("M135 47V131","#c9b48e",1);
      ["以后公私均得请我弟负责。","由现在起，以后或暂别，","或永离，不得而知。"].forEach((verse,index) => text(146,67+index*23,verse,"verse"));
      return;
    }
    line("M135 47V131","#c9b48e",1);
    switch(motif) {
      case "archive":
        imageCard("feng-letter");break;
      case "paper":
        if(state==="why")fold();
        else slide(group(0,0,1,document),-11,0,700);
        break;
      case "turn":
        line("M105 58L28 112M45 110L28 112L31 94",jade,2.5);
        dot(105,58,4,red);dot(28,112,4,jade);text(91,79,"濛江");text(53,126,"宜城");break;
      case "front":
        if(state==="north"){
          line("M68 118V58L61 68M68 58L75 68",red,2.4,"none",{"stroke-dasharray":"4 3"});
          text(48,124,"钟祥");text(91,76,"往北");break;
        }
        for (const [i,city] of ["信阳","随县","钟祥"].entries()){
          dot(93,59+i*27,3.7,red);
          text(108,72+i*27,city);
          line("M85 "+(59+i*27)+"L40 91",red,1.4,"none",{"stroke-dasharray":"4 3"});
        }
        line("M47 83L40 91L48 96",red);text(27,112,"鄂北");break;
      case "cities":
        shelter(55,108);shelter(87,96);
        line("M25 115H117",sand);break;
      case "gorge":
        hills();water();line("M104 120H30L39 115M30 120L39 126",blue,2);break;
      case "banks":
        line("M69 49Q50 69 64 91T69 126",blue,11);
        dot(32,82,4,red);dot(105,81,4,jade);
        text(32,67,"西岸");text(105,67,"东岸");
        if(state==="ferry")line("M38 99h57l-7 -5M95 99l-7 5",red,1.7,"none",{"stroke-dasharray":"4 3"});
        break;
      case "cross":
        water();
        slide(group(70,84,1,()=>{
          line("M-22 7H22L15 16H-16Z",ink,2,sand);
          line("M0 7V-18L14 4H0",ink,1.6,paper);
        }),-37,0,1600);
        break;
      case "north":
        line("M58 118V57L49 66M58 57L67 66",jade,2.5);
        dot(58,118,4,red);text(86,79,"向北");break;
      case "ridge":
        hills();dot(81,93,4,red);
        if(state==="closed")svg(g,"ellipse",{cx:81,cy:93,rx:31,ry:21,fill:"none",stroke:red,"stroke-dasharray":"5 4"});
        break;
      case "men":
        person(50,114,ink,1.5);person(91,114,jade,1.5);
        break;
      case "quiet":
        hills();
        slide(dot(82,96,4,red),0,-5,740);
        break;
      case "village":
        hills();shelter(68,124);break;
      case "aid":
        line("M33 100L110 113",ink,3);person(36,122,jade,.89);person(109,123,jade,.89);
        line("M51 94Q60 87 74 94L93 101L91 109L52 101Z",ink,1.3,sand);
        break;
      case "radio":
        rect(43,72,62,43,jade,ink,4);rect(50,80,31,17,paper,ink);
        dot(92,91,5,sand);line("M52 72L33 51",ink,2);
        for(let i=0;i<3;i++)run(line("M"+(39+i*6)+" "+(55-i*5)+"Q52 "+(52-i*5)+" 55 "+(64-i*5),blue),[{opacity:.18},{opacity:1}],710,110*i);
        break;
      case "farewell":
        imageCard("yichang-farewell");break;
      case "stone":case "stones":
        hills();memorial(71,123);
        if(motif==="stones"){memorial(33,123);memorial(109,123);}
        break;
    }
    text(146,79,title,"title");
    text(146,106,detail,state==="firstwords"?"verse":"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourZizhongStage = {cards,draw};
})();
