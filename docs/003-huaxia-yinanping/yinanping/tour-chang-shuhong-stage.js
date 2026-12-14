(() => {
  const cards = {
    wuhu:["paper","上一回 · 安徽芜湖","小赭山的家书","把时间拨回1943年","ridge"],
    lanzhou:["paper","1943年 · 黄河河谷","甘肃兰州","向西进入河西走廊","corridor"],
    mission:["paper","1943年 · 抗战期间","要到莫高窟去","壁画和彩塑等人守护","cliff"],
    album:["paper","留法期间 · 常沙娜回忆","巴黎书摊上的图录","常书鸿先从图像认识敦煌","book"],
    "book-photo":["paper","1908年 · 伯希和考察照片","石窟被摄入图像","图录时代的莫高窟","photo"],
    "on-site":["paper","抗战期间 · 筹建设想","把工作设在洞窟旁","才方便随时就地查看","cliff"],
    six:["paper","1943年2月 · 兰州","一行六人","常书鸿、龚祥礼、陈延儒等","people"],
    truck:["paper","兰州向西北 · 河西走廊","乘汽车西行","路线按可核地名示意","truck"],
    anxi:["paper","河西走廊西段 · 今瓜州","汽车走到安西","还得再赶一段路","truck"],
    arrive:["paper","1943年3月下旬 · 敦煌","抵达莫高窟","距敦煌城区在东南方向","cliff"],
    "cliff-photo":["paper","莫高窟崖壁 · 2015年照片","窟门开在崖壁上","现代外景","photo"],
    "cave-shapes":["paper","洞窟内部 · 结构示意","壁画在墙上","彩塑立在窟中","interior"],
    "sand-before":["paper","初到莫高窟 · 险情示意","下层洞口被沙堵住","窟外栈道也有损坏","sand"],
    danger:["paper","初到莫高窟 · 窟内险情","壁画脱落，彩塑倒伏","先做急需的保护","interior"],
    committee:["paper","敦煌艺术研究所筹备委员会","高一涵、常书鸿","王子云等也参与筹备","people"],
    shortage:["paper","1943年 · 抗战时筹建","人、器材、路费都缺","要在洞窟附近常驻","book"],
    funds:["paper","赴敦煌前 · 筹路费","举办画展筹款","常书鸿筹措出行所需","easel"],
    institute:["paper","1944年 · 正式成立","国立敦煌艺术研究所","首任所长常书鸿","seal"],
    "sand-clear":["paper","初创时期 · 治沙示意","先疏通窟口","把窟前、窟里的沙搬走","sand"],
    barrier:["paper","窟外的保护","防沙沟与围墙","减少风沙、人畜扰动","barrier"],
    inventory:["paper","窟内的调查","壁画和彩塑分别记录","地点、内容、损坏情况","interior"],
    notebook:["paper","研究所 · 记录工作","每一窟都要留下记录","下一批人顺着记录继续查","book"],
    ladder:["paper","常沙娜回忆 · 临摹","白天攀梯进窟","在洞窟里对着原画看","ladder"],
    learn:["paper","临摹之前 · 人物画","邵芳教工笔重彩","先学线条和设色","easel"],
    "mural-photo":["paper","莫高窟壁画局部 · 五百强盗故事","纸上的临摹从细看开始","西魏第285窟壁画示例","photo"],
    pigment:["paper","傍晚 · 备颜料","手边的土黄、土红","用找得到的纸代用","pigment"],
    copy:["paper","临摹 · 纸上留下的图像","一层层画到纸上","留下可供比对的图像","easel"],
    "statue-photo":["paper","第45窟彩塑 · 敦煌博物馆复原","彩塑与墙上的画同在","展品照片","photo"],
    "clay-record":["paper","早期工作 · 彩塑调查","记录形态和年代","记清是哪一座洞窟","book"],
    duan:["paper","1946年 · 段文杰到敦煌","把临摹做下去","后来主持研究所工作","easel"],
    ouyang:["paper","1947年 · 欧阳琳到敦煌","从图案到整窟临摹","她和同事一起完成","easel"],
    uncertain:["paper","经费紧张 · 曾面临撤并","守窟要有稳定的人手","筹建之后仍要维持","seal"],
    exhibition:["paper","后来 · 兰州展出摹本","父女把画带出去","没到过洞窟的人也能看","easel"],
    quote:["paper","常书鸿致女儿 · 常沙娜口述",undefined,undefined,"book"],
    design:["paper","常沙娜 · 后来的设计","从壁画里学到的纹样","用在现代生活里","pattern"],
    repair:["paper","1956年以后 · 李云鹤","修复壁画和彩塑","研究怎样保护松动之处","interior"],
    scan:["paper","樊锦诗 · 推动数字敦煌","给洞窟建数字档案","采集、拼接、保存影像","scan"],
    today:["paper","今天 · 窟里还有人工作","检查原物、采集影像","保护由不同专业接续","scan"],
    next:["paper","下一篇 · 1946年昆明","云南大学至公堂","闻一多最后一次讲演","hall"],
  };
  const images={
    "book-photo":["chang-mogao-1908","1908年考察照片 · 吉美博物馆档案"],
    "cliff-photo":["chang-mogao-cliff","2015年莫高窟外景 · Zossolino"],
    "mural-photo":["chang-mogao-285","第285窟壁画局部 · 西魏"],
    "statue-photo":["chang-mogao-45","复原件照片局部 · Laika ac"],
  };
  function draw({panel,state,title,detail,text:quote,svg,words,move}) {
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#29423b",jade="#376b5a",red="#aa4c37",blue="#477682",sand="#b38b54",dune="#e5cd9e",paper="#fff6df";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",width=1.5,attrs={})=>svg(g,"path",{d,stroke,fill,"stroke-width":width,
      "stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const label=(x,y,value,style)=>words(g,x,y,value,"tour-csh-"+style);
    const run=(item,keyframes,duration=920,delay=0)=>move(item,keyframes,{duration,delay,easing:"ease-in-out"});
    function group(x,y,s,paint) {
      const parent=g;
      const layer=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+s+")"});
      g=svg(layer,"g");
      const item=g;paint();g=parent;
      return item;
    }
    function person(x,y,s,tone=jade) {
      return group(x,y,s,()=>{
        path("M-2 -10L-5 0M3 -10L6 0",ink,"none",2.3);
        path("M-6 -10L-4 -22H4L6 -10Z",tone,tone,1.4);
        dot(0,-27,4,ink);
      });
    }
    function book() {
      rect(23,63,98,60,paper,sand,3);
      path("M71 64v58",sand);
      for(const y of [78,89,100,111])path("M32 "+y+"h27m22 0h29",sand,"none",1);
    }
    function cliff() {
      path("M13 122V72L38 63L49 67L68 56L88 63L103 59L125 74V122Z",ink,dune,1.65);
      for(const [x,y] of [[28,94],[48,84],[77,89],[103,88],[46,111],[82,111],[106,111]]){
        path("M"+(x-5)+" "+y+"v-6q5-9 10 0v6Z",ink,sand,1);
      }
      path("M14 99Q54 98 70 101T124 99",sand);
    }
    function inside(){
      path("M21 120V86Q22 53 72 52Q114 54 119 86V120Z",ink,dune,1.8);
      path("M29 112V81h30v30m30 1V80h19v32",sand,"none",1.2);
      for(const [x,y] of [[35,87],[47,96],[35,104],[96,88],[103,101]])dot(x,y,3,red);
      const statue=group(74,109,1.18,()=>{
        dot(0,-24,4.6,sand);
        path("M-9 0L-5 -15L0 -18L5 -15L9 0Z",jade,jade,2);
        rect(-12,0,24,4,sand,ink,1);
      });
      if(state==="danger")run(statue,[{opacity:.9},{opacity:.35}],820);
    }
    if(images[state]){
      const [photo,credit]=images[state];
      const wide=state==="cliff-photo";
      const width=wide?302:121;
      const photoLayer=group(0,0,1,()=>{
        rect(18,46,width+2,100,"#e8dbc1","#aa9574",3);
        const href="assets/tour/sources/"+photo+".webp";
        const framing=state==="statue-photo"?"xMidYMax slice":"xMidYMid meet";
        svg(g,"image",{href,x:19,y:47,width,height:98,preserveAspectRatio:framing});
      });
      if(!wide){
        label(155,80,title,"title");
        label(155,107,detail,"detail");
      }
      run(photoLayer,[{opacity:.14},{opacity:1}],780);
      label(170,161,credit,"credit");
      return;
    }
    path("M135 47V134","#c9b48e","none",1);
    if(state==="quote"){
      book();
      const at=quote.indexOf("，")+1;
      label(146,73,quote.slice(0,at),"verse");
      label(146,103,quote.slice(at),"verse");
      return;
    }
    switch(cards[state][4]){
      case "ridge":
        path("M14 114L44 84L61 97L83 59L125 114Z",ink,dune,1.8);dot(81,99,4.4,red);break;
      case "corridor":
        path("M119 64Q93 95 63 81T16 116",sand,"none",9);
        path("M111 69L24 111m1 -11l-1 11l15 1",jade,"none",2.4,{"stroke-dasharray":"4 3"});break;
      case "cliff":
        cliff();break;
      case "book":
        run(group(0,0,1,book),[{opacity:.3,transform:"translateX(-8px)"},{opacity:1,transform:"translateX(0)"}],680);break;
      case "people":
        for(let i=0;i<3;i++)run(person(36+i*33,114,1.23,i===0?red:jade),
          [{transform:"translateX(10px)"},{transform:"translateX(0)"}],900,i*80);
        break;
      case "truck":
        path("M13 118h112",sand,"none",2.5);
        run(group(71,104,1,()=>{
          rect(-33,-19,35,19,dune,ink);rect(2,-12,21,12,jade,ink);dot(-21,3,4.5,ink);dot(15,3,4.5,ink);
        }),[{transform:"translateX(23px)"},{transform:"translateX(-6px)"}],1460);
        break;
      case "interior":
        inside();break;
      case "sand":
        cliff();
        const heap=path("M13 127Q31 101 56 112Q80 91 111 110L124 126Z",sand,dune,1.5);
        if(state==="sand-clear")run(heap,[{opacity:1,transform:"translateX(0)"},{opacity:.18,transform:"translateX(-6px)"}],1370);
        break;
      case "barrier":
        cliff();rect(14,110,111,10,jade,ink,1);
        path("M18 129q35 -12 64 -3t43 0",blue,"none",2);
        break;
      case "seal":
        rect(26,56,91,68,paper,sand,3);
        for(const y of [68,80,92,104])path("M37 "+y+"h37",sand,"none",1.3);
        rect(87,97,18,17,"none",red,1);
        break;
      case "ladder":
        cliff();path("M24 128L62 64L69 65L31 128M29 119l8 0m-3 -8h8m-2 -9h7m0 -10h7m-1 -10h7",ink);
        break;
      case "easel":
        path("M29 126L49 87M92 126L75 87M59 103V119",ink,"none",2.1);
        rect(35,59,57,44,paper,sand,1);
        path("M41 94Q51 74 62 83T86 65",red,"none",2.6);
        break;
      case "pigment":
        for(const [x,color] of [[38,sand],[71,red],[103,jade]]){
          dot(x,92,11,color);path("M"+(x-13)+" 99q13 15 26 0",ink,"none",1.25);
        }
        break;
      case "pattern":
        rect(23,56,99,67,paper,sand,3);
        for(const x of [42,72,103]) {
          path("M"+x+" 70q21 16 0 32q-21-16 0-32Z",jade,"none",2);
          dot(x,86,4,red);
        }
        break;
      case "scan":
        inside();
        run(rect(24,62,3,56,blue),[{transform:"translateX(0)"},{transform:"translateX(87px)"}],1400);
        break;
      case "hall":
        rect(25,82,86,40,dune,ink);
        path("M18 82l49 -22 51 22Z",ink,jade,1.55);
        rect(56,94,22,28,paper,ink);
        break;
    }
    label(146,80,title,"title");
    label(146,108,detail,"detail");
  }
  window.tourChangShuhongStage={cards,draw};
})();
