(() => {
  const cards = {
    "old-paper": ["paper","1977年的旧报 · 办法从哪里印出来"],
    lead: ["lead","铅排 · 捡字、排成行、拼成版"],
    reflow: ["lead","铅排 · 漏一个字，后面的字往后挪"],
    project: ["machine","1975年 · 北大开始试验汉字精密照排"],
    split: ["machine","王选与陈堃銶 · 两件事要接上"],
    layout: ["paper","文字进入软件 · 输入、修改、安排版面"],
    pixels: ["machine","点阵 · 同一个字放大，要记更多的点"],
    outline: ["machine","轮廓 · 存笔画边缘的直线和曲线"],
    scale: ["machine","输出 · 复原成所需大小的字"],
    compose: ["paper","排版 · 指定字号、栏宽、位置"],
    title: ["paper","同一个字 · 排在正文，也能放大做标题"],
    tape: ["machine","联调 · 打孔纸带送入机器"],
    codes: ["machine","打印结果 · 对着编码和位置查错"],
    faults: ["machine","联调 · 一台出故障，整条工序就会停"],
    delay: ["paper","从原定7月1日到7月27日 · 样张迟了"],
    output: ["machine","1979年7月27日 · 北大样机整张输出"],
    sample: ["paper","报纸样张 · 1979年"],
    book: ["paper","图书样书 · 1980年9月"],
    "daily-question": ["paper","走出研究室 · 设备能不能天天用"],
    wire: ["paper","新华社 · 《前进报》和每日新闻稿"],
    four: ["paper","《经济日报》· 1987年5月22日"],
    deadline: ["machine","生产调试 · 下一次出报前排查故障"],
    retire: ["lead","1988年7月 · 报社卖掉全部铅字"],
    remote: ["machine","版面远传 · 外地收到版面后印报"],
    artifacts: ["paper","样张、手稿与胶片 · 陈堃銶保存的实物"],
    museum: ["paper","2020年 · 科研实物入藏中国国家博物馆"],
    next: ["paper","1980年 · 奉新山区泥洋小学"],
  };

  function draw({panel,state,svg,move}) {
    const ink = "#344941", red = "#a45b43", brass = "#a28864", green = "#688373";
    const paper = "#faf1d8", tint = "#dae2d2", blue = "#497483", shaded = "#eee0c1";
    const root = svg(panel,"g",{class:"tour-typesetting-illustration","aria-hidden":"true"});
    const group = (parent=root,attrs={}) => svg(parent,"g",attrs);
    const rect = (x,y,width,height,fill=paper,stroke=brass,parent=root) =>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:2.5});
    const line = (d,stroke=ink,parent=root,width=1.6,fill="none",more={}) =>
      svg(parent,"path",{d,fill,stroke,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...more});
    function words(parent,x,y,value,{color=ink,size=16,weight=650}={}) {
      svg(parent,"text",{x,y,fill:color,"font-size":size,"font-weight":weight,"text-anchor":"middle"}).textContent=value;
    }
    function show(node,delay=0,x=0,y=7) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:530,delay,easing:"ease-out"});
    }
    function trace(d,color=blue,delay=0) {
      const mark=line(d,color,root,2,"none",{pathLength:1});
      move(mark,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:780,delay});
    }
    function page(x,y,width,height,title,columns=2,parent=root) {
      const g = group(parent);
      rect(x,y,width,height,paper,brass,g);
      if (title) {
        words(g,x+width/2,y+18,title,{size:width<130?12:15});
        line("M"+(x+8)+" "+(y+24)+"h"+(width-16),red,g);
      }
      const column=(width-18)/columns;
      for(let row=title?32:13;row<height-6;row+=10) {
        for(let col=0;col<columns;col++) {
          line("M"+(x+9+col*column)+" "+(y+row)+"h"+(column-7),brass,g,1.25);
        }
      }
      return g;
    }
    function labelRow(labels) {
      const gap=8, width=(302-gap*(labels.length-1))/labels.length;
      for(const [i,label] of labels.entries()) {
        const g=group(), x=19+i*(width+gap);
        rect(x,76,width,43,i===labels.length-1?tint:paper,green,g);
        words(g,x+width/2,103,label,{size:label.length>5?14:16});
        show(g,i*220,0,8);
      }
    }
    function tile(x,y,char,fill,parent=root) {
      const g=group(parent);
      rect(x,y,23,29,fill,brass,g);
      words(g,x+11.5,y+20,char,{size:14});
      return g;
    }
    function glyphGrid(x,y,cell,resolution) {
      const water=[
        "000100000","000100010","000100100","111101000","001110100",
        "010101010","100100001","000100000","001100000",
      ];
      const g=group();
      const span=9*cell;
      rect(x-2,y-2,span+4,span+4,paper,green,g);
      const count=9*resolution;
      const side=cell/resolution;
      for(let row=0;row<count;row++) {
        for(let col=0;col<count;col++) {
          const on=water[Math.floor(row/resolution)][Math.floor(col/resolution)]==="1";
          svg(g,"rect",{x:x+col*side,y:y+row*side,width:side-.55,height:side-.55,fill:on?ink:shaded});
        }
      }
      return g;
    }
    const glyph = "M28 0h5v25q12-9 17-17l5 5q-8 9-18 16 9 13 23 19l-4 6q-16-8-23-24v21q0 4-5 4h-9v-6h9V29Q18 45 3 54l-3-6Q13 40 20 25H3v-5h24l1 4Z";
    function water(x,y,scale,stroke,fill) {
      const anchor=group(root,{transform:"translate("+x+" "+y+") scale("+scale+")"});
      const g=group(anchor);
      const shape=line(glyph,stroke,g,1.2,fill,{pathLength:1});
      return {g,shape};
    }
    function device(x,y,width,title,parent=root) {
      const g=group(parent);
      rect(x,y,width,52,ink,green,g);
      rect(x+7,y+8,width-14,33,tint,green,g);
      words(g,x+width/2,y+29,title,{size:14});
      return g;
    }
    function strip(x,y,width) {
      const g=group();
      rect(x,y,width,27,paper,brass,g);
      for(let dx=8;dx<width-5;dx+=9) {
        svg(g,"circle",{cx:x+dx,cy:y+14,r:1.45,fill:ink});
        if(dx%4!==3)svg(g,"circle",{cx:x+dx,cy:y+7,r:1.8,fill:ink});
        if(dx%3!==2)svg(g,"circle",{cx:x+dx,cy:y+21,r:1.8,fill:ink});
      }
      return g;
    }
    const note = text => words(root,170,148,text,{size:13,color:green});

    switch(state) {
      case "old-paper":
        show(page(67,51,206,78,"人民日报",3));
        note("版面示意");
        break;
      case "lead":
      case "reflow": {
        rect(23,48,117,85,shaded,brass);
        for (const [i,char] of Array.from("版新排字纸报").entries()) {
          tile(32+(i%3)*33,56+Math.floor(i/3)*34,char,tint);
        }
        trace("M144 91h29l-6-6m6 6-6 6",red);
        rect(179,58,138,66,paper,brass);
        for (const [i,char] of Array.from("中文报纸").entries()) {
          show(tile(185+25*(i+(state==="reflow"&&i>=2?1:0)),77,char,shaded),180+i*125,-20,-13);
        }
        if (state==="reflow") {
          const insert = tile(235,77,"的","#edccb5");
          show(insert,850,0,-19);
        }
        note(state==="lead"?"从字架拣字，拼进版框":"改动一个字，会牵动后面的字");
        break;
      }
      case "project": {
        show(page(76,48,188,89,"汉字精密照排",1));
        note("七四八工程的一个子项目");
        break;
      }
      case "split":
        labelRow(["字形与设备","编辑与排版"]);
        note("王选 · 总体设计   陈堃銶 · 软件设计");
        break;
      case "layout":
        labelRow(["输入文字","校改","编排成页"]);
        break;
      case "pixels":
        show(glyphGrid(52,65,6,1));
        trace("M127 94h54l-7-6m7 6-7 6",red,100);
        show(glyphGrid(210,52,9,2),300);
        note("字号变大，点阵变密");
        break;
      case "outline": {
        const {shape}=water(52,64,1,blue,"none");
        move(shape,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1650});
        trace("M139 93h54",red);
        const contour=water(220,62,1.1,blue,"none");
        show(contour.g,420);
        note("字形示意 · 记录轮廓而非逐点存储");
        break;
      }
      case "scale": {
        const small=water(77,89,.54,ink,ink);
        const large=water(214,52,1.38,ink,ink);
        show(small.g,120);
        show(large.g,430);
        trace("M130 95h62l-7-7m7 7-7 7",red);
        note("同一字形复原成不同字号");
        break;
      }
      case "compose":
      case "title": {
        const drawn=page(107,48,126,89,state==="title"?"中文排版":"",2);
        show(drawn);
        trace("M96 59v69m-6-9 6 9 6-9M243 84h32",blue,210);
        words(root,57,88,"字号");
        words(root,273,110,"栏宽");
        note(state==="title"?"用大字作标题，用小字排正文":"排版软件决定字和栏的位置");
        break;
      }
      case "tape": {
        const reel=strip(23,82,152);
        device(182,66,132,"纸带输入机");
        move(reel,[{transform:"translateX(-22px)",opacity:.45},{transform:"translateX(10px)",opacity:1}],
          {duration:1200,easing:"ease-out"});
        note("纸带孔位示意");
        break;
      }
      case "codes": {
        const g=group();
        rect(90,48,159,88,paper,brass,g);
        words(g,170,74,"字码     位置");
        words(g,170,104,"A4       x, y",{color:blue});
        note("编码和坐标示意");
        show(g,220,0,-14);
        break;
      }
      case "faults":
        labelRow(["纸带机","主机","照排控制器"]);
        note("逐台调试");
        break;
      case "delay":
        labelRow(["7月1日","7月27日"]);
        note("原定出样                         整版输出");
        break;
      case "output": {
        device(86,49,167,"激光照排机");
        const g=page(118,91,104,43,"样张",2);
        move(g,[{transform:"translateY(-29px)",opacity:0},{transform:"translateY(0)",opacity:1}],
          {duration:1300,easing:"ease-out"});
        trace("M103 89h133",red);
        note("设备与输出过程示意");
        break;
      }
      case "sample":
        show(page(58,48,224,88,"汉字信息处理",3));
        note("报头据馆藏 · 版面示意");
        break;
      case "book": {
        const g=group();
        rect(117,50,104,86,shaded,red,g);
        line("M130 50v86",red,g,2);
        words(g,173,96,"伍豪之剑");
        show(g,140,-12,0);
        note("书名据陈堃銶回忆 · 书封示意");
        break;
      }
      case "daily-question":
        show(page(39,53,105,74,"样张"));
        trace("M153 90h34l-7-6m7 6-7 6",red,160);
        show(page(201,53,100,74,"日常出版"),420);
        note("从试验到每天出报");
        break;
      case "wire":
        show(page(44,53,115,77,"前进报"),120);
        show(page(180,53,116,77,"新华社新闻稿"),350);
        note("试用后的排印成果 · 版面示意");
        break;
      case "four":
        for(let i=0;i<4;i++)show(page(26+i*73,55,64,73,["一版","二版","三版","四版"][i],1),i*225);
        note("当日四个版面用上激光照排");
        break;
      case "deadline": {
        device(35,62,117,"照排设备");
        trace("M158 87h33l-7-6m7 6-7 6",red,110);
        show(page(197,56,103,67,"待出版"),290);
        note("故障必须在出报前排除");
        break;
      }
      case "retire": {
        const g=group();
        for(const [i,char] of Array.from("铅字排版").entries())tile(47+31*i,75,char,shaded,g);
        move(g,[{opacity:1},{opacity:.22}],{duration:1500,delay:280});
        show(page(202,56,95,73,"整版照排"),420);
        break;
      }
      case "remote":
        show(page(36,53,93,72,"发出版面"));
        trace("M143 91h57l-8-6m8 6-8 6",blue,190);
        show(page(214,53,93,72,"外地印报"),550);
        break;
      case "artifacts":
      case "museum":
        show(page(21,58,91,70,"报纸样张"),70);
        show(page(124,58,91,70,"手写设计稿"),290);
        show(page(227,58,91,70,"查字模胶片"),500);
        note(state==="museum"?"中国国家博物馆 · 藏品示意":"科研过程中留下的材料");
        break;
      case "next": {
        const g=group();
        rect(108,56,124,64,shaded,brass,g);
        line("M96 57l74-21 75 21Z",green,g,1.7,tint);
        rect(150,76,39,44,paper,brass,g);
        show(g,180);
        note("江西奉新 · 课堂示意");
        break;
      }
    }
  }

  window.tourChenTypesettingStage = {
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
