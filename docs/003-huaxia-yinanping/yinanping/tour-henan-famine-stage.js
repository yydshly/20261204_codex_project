(() => {
  const cards = {
    mountain:["paper","河北易县 · 上一篇","太行山中的狼牙山","山里的百姓曾向外转移","mountain"],
    turn:["paper","1942年 · 河南","从易县到洛阳","时间推进到荒年","turn"],
    station:["paper","洛阳 · 陇海线","许多人赶到车站","想去陕西找口吃的","station"],
    dry:["paper","1942年春夏","河南多地少雨","好些地方麦子歉收","dry"],
    wheat:["paper","春麦需要水","麦苗缺水","夏粮少收","dry"],
    autumn:["paper","还指望秋粮","秋天的庄稼也歉收","家里的粮接不上","dry"],
    locust:["paper","豫东等地 · 秋粮受损","干旱又遇蝗虫","各地程度不同","locust"],
    empty:["paper","从夏收到秋收","家里存粮见底","下一季还要等","bin"],
    traffic:["paper","抗战前线","开封已被日军占领","交通线受限","blocked"],
    levy:["paper","收成少，军粮仍要筹","战时粮食负担","部分驻军要就地筹粮","sacks"],
    firstfile:["paper","1942年11月 · 使馆转报","谢伟思走访记录","歉收、税粮、军粮征用","document"],
    strain:["paper","亩产少收以后","手中余粮更少","不少人无粮可吃","bin"],
    porridge:["paper","战时救急","设收容所、施粥","还有人等不到救济","bowl"],
    leave:["paper","从田间到车站","很多人先离乡","去外地找粮","people"],
    rail:["paper","陇海铁路 · 向西","火车从洛阳出发","沿豫西驶入陕西","rail"],
    pass:["paper","河南与陕西之间","过潼关入关中","再往西到西安","rail"],
    baoji:["paper","关中西部","西安以西是宝鸡","进陕西后继续西行","rail"],
    border:["paper","战时交通受阻","西去铁路线还通","很多人聚到洛阳等车","blocked"],
    register:["paper","洛阳 · 赈济会办事处","组织转运灾民","主要往陕西方向","document"],
    crowd:["paper","张高峰在河南采访","火车上挤满了人","车厢里外都是灾民","crowd"],
    risk:["paper","挤车的风险","有人从车上摔下","见《豫灾实录》","rail"],
    forman:["paper","福尔曼馆藏 · 洛阳一带","连车头上都坐着人","编目约摄于1943年","crowd"],
    waiting:["paper","白修德后来回忆","很多人等在站旁","盼下一班西行的车","people"],
    walking:["paper","沿着铁轨","也有人步行","一程程向西","people"],
    unknown:["paper","这张照片里的灾民","没有留下名字","去向也未见于照片","document"],
    lap:["paper","逃荒者口述","李德明抱着孩子","挤上西去的火车","mother"],
    cold:["paper","从豫西往陕西","车顶风冷","孩子又饿又冻","mother"],
    lingbao:["paper","灵宝附近 · 李德明回忆","路上听见炮声","车次和位置未详","rail"],
    cross:["paper","西过潼关","进入陕西关中","火车继续向西","rail"],
    seek:["paper","西安 · 下了火车","城里有先到的亲戚","李德明想求助","mother"],
    doctor:["paper","孩子发了烧","想找个医生","李德明在西安下车","mother"],
    xian:["paper","李德明回忆","西安站之后","先去北关落脚","station"],
    north:["paper","西安北关","灾民聚集","不少人在城外先住下","people"],
    shelter:["paper","口述所见","挖了个地窖","用来临时遮身","shelter"],
    child:["paper","西安北关","孩子没能救回来","当时没有找到医生","mother"],
    together:["paper","与同乡再出发","再上西去的火车","从西安往宝鸡","people"],
    baojiNext:["paper","西安继续往西","丈夫先去宝鸡","李德明随后去那里","rail"],
    shelters:["paper","陕西 · 难民集中处","收容所一度不够","灾民继续找落脚处","shelter"],
    bowl:["paper","西安有施粥和发粮","有人领到口粮","有人还得往西走","bowl"],
    onward:["paper","从西安继续往西","再找个落脚地","宝鸡也是去向之一","rail"],
    school:["paper","给到陕的河南难童","在西安筹办学校","兴豫学校","school"],
    opera:["paper","西安南院门","常香玉义演","为兴豫学校筹款","opera"],
    settle:["paper","落脚以后","在宝鸡过日子","陆续有人在当地安家","shelter"],
    paper:["paper","1943年2月1日 · 报道题名","《豫灾实录》","张高峰发回的通讯","document"],
    relief:["paper","1943年4月 · 使馆公文","转报报纸消息","陕西粮食运往河南","document"],
    sacks:["paper","陕西到河南","小麦装车东运","同一条铁路反向运粮","sacks"],
    grainTrain:["paper","陇海铁路 · 救灾运输","几天优先运粮","据当时报刊转报","rail"],
    twoway:["paper","同一条铁路线","灾民往西，赈粮往东","两件事在一条路上","twoway"],
    end:["paper","洛阳 · 宝鸡","还要等人到站","有人没能和家人同到","people"],
    next:["paper","下一篇 · 1942年5月","山西辽县麻田","回到太行山区","mountain"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#213f3c",jade="#226657",paper="#fff8e6",blue="#407890",sand="#ad8651",red="#a04d34",light="#e5d1ad";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=1)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",attrs={})=>svg(g,"path",{d,fill,stroke,"stroke-width":w,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const text=(x,y,msg,style="label")=>words(g,x,y,msg,"tour-hf-"+style);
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
    const ridge = () => {
      line("M14 116L36 83L58 99L90 57L123 116Z",ink,1.7,light);
      line("M26 98L36 83L47 93M76 75L90 57L104 79",jade,1.5);
    };
    const oldRail = (y) => {
      line("M19 "+(y-4)+"H121M19 "+(y+4)+"H121",blue,1.3);
      for(let i=0;i<12;i++)line("M"+(23+i*8)+" "+(y-8)+"v16",sand,1.2);
    };
    function train(x,y,color,from) {
      slide(group(x,y,1,()=>{
        const parent=g;
        if(state!=="grainTrain")g=svg(g,"g",{transform:"translate(69 0) scale(-1 1)"});
        rect(0,-21,19,22,color,ink,1);
        line("M19 -14H69L59 -2H19Z",ink,1.7,color);
        rect(44,-30,7,16,color,ink);rect(6,-17,7,8,paper,ink);
        for(const point of [10,27,48,57])dot(point,0,4,ink);
        g=parent;
      }),from,0,1540);
    }
    function bag(x,y,scale=1) {
      return group(x,y,scale,()=>{
        line("M-8 -12L-5 -20L-10 -25H9L5 -20L9 -12Q19 7 4 9H-6Q-19 7 -8 -12Z",ink,1.2,light);
        line("M-6 -19H6",sand,2);
      });
    }
    function page() {
      rect(36,49,67,80,paper,ink,2);
      line("M45 63H93",red,2.6);
      line("M45 71H78",blue,1.1);
      for(let i=0;i<5;i++)line("M45 "+(81+8*i)+"H"+(i===4?74:94),sand,1.25);
    }
    function riceBowl() {
      line("M26 87Q68 78 111 88Q105 112 85 121H49Q33 112 26 87Z",ink,1.8,jade);
      line("M27 88Q68 95 110 88",paper,1.8);
      for(let i=0;i<3;i++) {
        const x=47+i*20;
        const steam=line("M"+x+" 82c10 -9 -7 -14 0 -24",sand,1.3);
        run(steam,[{opacity:0,transform:"translateY(5px)"},{opacity:.75,transform:"translateY(0)"}],920,120*i);
      }
    }
    function sprouts() {
      for(let i=0;i<4;i++){
        const x=36+i*22;
        line("M"+x+" 114V"+(i%2===0?69:78),sand,2.3);
        line("M"+x+" 95q-8 -14 -15 -11q10 11 15 11",sand,1.3);
        if(state!=="locust")line("M"+x+" 92q13 -13 18 -16q-4 15 -18 16",sand,1.3);
      }
      line("M15 119H126M53 119l-12 9M91 119l7 9M70 119l5 -4",red,1.25);
    }
    line("M135 47V131","#c9b48e",1);
    if (state==="forman" || state==="unknown") {
      svg(g,"image",{
        href:"assets/tour/sources/henan-luoyang-engine.webp",x:12,y:48,width:115,height:77,
        preserveAspectRatio:"xMidYMid meet",
      });
      text(146,79,title,"title");
      text(146,106,detail,"body");
      return;
    }
    switch(motif) {
      case "mountain":ridge();break;
      case "turn":
        line("M82 52L43 112L45 99M43 112L57 106",jade,2.4);
        dot(81,53,4,sand);dot(43,112,5,jade);text(105,68,"易县");text(78,124,"洛阳");break;
      case "dry":
        sprouts();
        if(state==="dry")dot(99,55,9,red);
        if(state==="autumn")line("M20 67H113",sand,1.5,"none",{"stroke-dasharray":"4 5"});
        break;
      case "locust":
        sprouts();
        for(let i=0;i<3;i++) {
          const insect=group(41+29*i,62+i%2*13,.83,()=>{
            line("M-10 0H9M-4 0L-8 -5M4 0L12 -6M2 1L8 6M-5 1L-9 6",ink,1.7);
            dot(9,0,2.6,red);
          });
          slide(insect,17,-12,880,i*100);
        }break;
      case "bin":
        line("M32 65H105L98 118Q72 133 40 118Z",ink,1.9,light);
        svg(g,"ellipse",{cx:69,cy:67,rx:37,ry:11,fill:paper,stroke:sand});
        for(let i=0;i<4;i++)dot(47+i*12,67-(i%2)*2,1.8,sand);
        break;
      case "blocked":
        oldRail(94);
        line("M68 73V116M59 71L78 77M59 117L78 111",red,3);
        text(68,63,"战时受阻");
        break;
      case "sacks":
        slide(bag(44,93,.83),-19,0,900);
        slide(bag(75,109,.97),-19,0,900,110);
        slide(bag(106,94,.86),-19,0,900,210);
        break;
      case "document":
        slide(group(0,0,1,page),-14,1,720);
        break;
      case "bowl":riceBowl();break;
      case "people":
        for(let i=0;i<4;i++)slide(person(34+i*22,108+(i%2)*8,i%2?jade:sand,.94),state==="waiting"?0:12,0,1040,i*110);
        line("M20 123H122",sand);break;
      case "station":
        rect(28,74,81,43,light,ink);
        line("M19 74L66 57L118 74Z",ink,2,jade);
        rect(58,81,17,36,paper,ink);
        line("M19 124H122",blue,2);break;
      case "rail":
        oldRail(111);
        train(31,103,state==="grainTrain"?red:jade,state==="grainTrain"?-19:20);
        if(state==="pass"||state==="cross"){
          line("M24 124H112M24 124l10 -4M24 124l10 4",blue,1.8);
        }break;
      case "crowd":
        oldRail(115);
        train(23,101,jade,0);
        for(let i=0;i<5;i++)person(33+i*15,83+(i%2)*3,i%2?blue:ink,.64);
        text(67,132,"场景示意","small");
        break;
      case "mother":
        person(63,114,red,1.9);
        if(state==="child") {
          line("M91 67v46",sand,1.3);
          dot(105,102,3.8,sand);
        } else {
          const cradle=group(82,88,1,()=>{
            line("M-9 -5Q1 -11 12 -5L9 8Q-2 13 -10 3Z",ink,1.4,light);
            dot(5,-6,3.2,sand);
          });
          slide(cradle,0,4,690);
        }break;
      case "shelter":
        line("M17 116Q25 88 43 82L71 75Q87 78 118 116Z",sand,2,light);
        line("M55 113V98Q69 79 84 98V113Z",ink,1.8,jade);
        if(state==="settle"){rect(24,89,17,24,paper,ink);line("M18 89L32 74L48 89Z",ink,1.8,sand);}
        break;
      case "school":
        rect(25,51,88,46,jade,ink,2);
        line("M36 65h65M38 77h47",paper,1.3);
        for(let i=0;i<4;i++){person(39+i*20,126,i%2?jade:sand,.8);rect(30+i*20,112,15,6,light,ink,1);}
        break;
      case "opera":
        rect(23,50,94,73,ink,ink,2);
        rect(31,62,78,48,paper,sand);
        line("M31 62H50L41 106H31ZM109 62H90L99 106H109Z",red,1.7,red);
        person(70,104,red,1.08);
        break;
      case "twoway":
        line("M117 70H25l10 -8M25 70l10 8",jade,2.6);
        line("M25 104H117l-10 -8M117 104l-10 8",red,2.6);
        text(73,61,"灾民西行");text(73,125,"赈粮东运");
        break;
    }
    text(146,79,title,"title");
    text(146,106,detail,"body");
    run(g.lastElementChild,[{opacity:0},{opacity:1}],420);
  }
  window.tourHenanFamineStage = {cards,draw};
})();
