(() => {
  const cards={
    date:["paper","1952年10月14日 · 朝鲜半岛中部","上甘岭战役打响","五圣山南麓 · 金化前线"],
    "intro-carry":["paper","上甘岭 · 从地面阵地到收治处","跟着担架看伤员的去向","山路和洞口位置未详"],
    orientation:["paper","方位示意 · 朝鲜半岛中部","",""],
    ridges:["paper","1952年10月14日 · 两处山地","",""],
    shelter:["paper","坑道剖面示意","",""],
    exposure:["paper","地面 · 山顶和山路","",""],
    covered:["paper","10月21日 · 守备部队转入坑道","",""],
    carry:["paper","据于明汉回忆 · 接护去向示意","",""],
    dress:["paper","半山腰掩体 · 于明汉和几位卫生员","",""],
    "night-route":["paper","据周培松回忆 · 夜间转移示意","",""],
    station:["paper","四十五师收容所 · 坑道确址未详","",""],
    many:["paper","王清珍回忆 · 最忙时","",""],
    supply:["paper","由山路送往坑道 · 走向示意","",""],
    routine:["paper","卫生员把水、药和食物送到伤员床边","",""],
    medicine:["paper","据王清珍回忆 · 照看曹忠林","",""],
    stable:["paper","据王清珍回忆 · 曹忠林的伤情慢慢稳住","",""],
    "night-duty":["paper","据王清珍回忆 · 夜间值班","",""],
    loss:["paper","口述所记 · 一位未留名的伤员","",""],
    song:["paper","据王清珍回忆 · 一位伤员请她唱歌","",""],
    remember:["paper","口述所记 · 唱歌次日，战友牺牲","",""],
    campaign:["paper","中国人民志愿军战史所记的战役时段","",""],
    account:["paper","上甘岭 · 两份后来写下的回忆","于明汉记接护","周培松记夜路和担架"],
    film:["paper","1956年 · 电影《上甘岭》","编剧林杉取材于王清珍","王兰是影片中的卫生员"],
    "two-songs":["paper","战地回忆与后来的电影","",""],
    clinic:["paper","战后 · 湖北孝感","王清珍继续从事卫生工作","退休后也在当地给人看病"],
    family:["paper","家里的讲述","王清珍的孙子刘航","在她去世后接着讲"],
    museum:["paper","今日 · 辽宁丹东","抗美援朝纪念馆","坑道复原展陈与战史资料"],
    relay:["paper","回看 · 抬担架的人和接护的人","",""],
    next:["paper","下一篇 · 1955年","浙江大陈岛","从山地转到海上"],
  };

  function draw({panel,state,title,detail,svg,move}){
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#263e35", paper="#faefd2", soil="#bfa17a", rust="#945537";
    const green="#3f785e", blue="#35697a", dark="#4a5b5d", gold="#d0a758";
    const path=(d,stroke=ink,width=1.7,fill="none",attrs={})=>svg(g,"path",{
      d,fill,stroke,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs,
    });
    const rect=(x,y,width,height,fill=paper,stroke="none",rx=3)=>svg(g,"rect",{x,y,width,height,rx,fill,stroke});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const text=(x,y,value,style="line")=>{
      const label=svg(g,"text",{x,y,class:"tour-shgg-"+style});
      label.textContent=value;
      return label;
    };
    const veil=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:490,fill:"both"});
    const trace=(node,length)=>move(node,[{strokeDasharray:"0 "+length},{strokeDasharray:length+" 0"}],
      {duration:1280,fill:"both"});
    const carriedPath="M97 78Q132 82 158 108T211 131H244";
    const transportStates=["carry","night-route","relay"];
    function carrier(){
      const group=svg(g,"g",{});
      const line=(d,attrs)=>svg(group,"path",{d,fill:"none",stroke:paper,"stroke-width":2.2,"stroke-linecap":"round",...attrs});
      for(const x of [87,107]){
        svg(group,"circle",{cx:x,cy:75,r:3.2,fill:ink,stroke:paper,"stroke-width":.7});
        line("M"+x+" 80v9m-2 5 2-5 3 5",{stroke:ink,"stroke-width":3.2});
      }
      line("M86 86h23",{stroke:rust,"stroke-width":2.9});
      line("M92 82h10",{stroke:rust});
      move(group,[
        {transform:"translate(0,0)",opacity:1,offset:0},
        {transform:"translate(42px,17px)",opacity:1,offset:.32},
        {transform:"translate(85px,49px)",opacity:1,offset:.66},
        {transform:"translate(148px,47px)",opacity:.95,offset:1},
      ],{duration:1830,delay:260,fill:"both",easing:"ease-in-out"});
    }
    function section(){
      const atNight=["night-route","night-duty","loss","song","remember"].includes(state);
      const carry=transportStates.includes(state);
      rect(12,43,316,120,atNight?"#cbd2ce":"#e8e9d5",soil,5);
      path("M13 139L38 117L73 87L97 77L119 83L150 101L178 111L205 116L249 114L280 127L328 136V163H13Z",
        "#7b6b4d",1.6,soil);
      for(const y of [137,148,157]){
        path("M18 "+y+"q37-5 77 0t76 0t76 0t71 0","#a58560",.9);
      }
      text(26,70,"地面阵地","strong");
      path("M129 84q9 3 16 9m54 37 16-2",soil,1.2);
      const room="M188 136Q199 124 216 123L291 124Q306 125 308 138V153H185Z";
      if(state==="exposure"){
        for(const [x,y] of [[83,62],[112,69],[150,85]])veil(path("M"+x+" "+y+"l9-7m-9 7-8-3",rust,2.8),x);
        text(172,73,"地面受炮火暴露","strong");
        text(170,176,"山地与坑道为示意","center");
        return;
      }
      path(room,"#816445",1.7,atNight?dark:paper);
      if(carry){
        path(carriedPath,blue,2.2,"none",{"stroke-dasharray":"4 4"});
        trace(path(carriedPath+"m-6-5 6 5-6 5",atNight?"#49798b":green,1.6),180);
        carrier();
      }
      if(state==="supply"){
        path("M90 123Q145 112 192 132L225 138m-7-5 7 5-8 3",green,2.4,"none",{"stroke-dasharray":"4 4"});
        rect(67,113,20,13,soil,ink);
        veil(rect(238,128,13,13,gold,ink),320);
      }
      if(["routine","medicine","stable","many","night-duty","loss","song","remember","station","dress","relay"].includes(state)){
        const dimmed=state==="loss"||state==="remember";
        const lineInk=atNight?paper:ink;
        path("M215 146h43m-40 0 0 5m36-5v5",lineInk,2.3);
        if(!dimmed){
          dot(223,137,3.5,lineInk);
          path("M230 141h21",lineInk,3.3);
        }
        if(["routine","medicine","stable","dress","night-duty"].includes(state)){
          const cup=rect(274,132,10,10,atNight?gold:paper,lineInk,1);
          veil(cup,200);
          path("M284 133h4v5h-4",lineInk,1.1);
        }
        if(atNight){
          veil(dot(291,138,4,gold),260);
          if(state==="song")text(167,92,"♪　《南泥湾》","strong");
        }
        if(state==="many")text(166,72,"最忙时 · 二十多名伤病员","strong");
        if(state==="stable")text(182,80,"曹忠林 · 伤情渐稳","strong");
      }
      const subtitles={
        shelter:"山体遮蔽 · 坑道",
        covered:"地下有了遮蔽",
        carry:"半山腰 · 掩体",
        dress:"清理伤口、止血、包扎",
        "night-route":"夜间担架下山",
        station:"收容所 · 接护重伤员",
        many:"收治位置示意",
        supply:"物资送入方向",
        routine:"喂水、喂药、喂饭",
        medicine:"一点水和药",
        stable:"照护后伤情稳定",
        "night-duty":"夜间值班 · 手电",
        loss:"尽力抢救，仍没留住",
        song:"伤员听歌 · 回忆",
        remember:"唱歌次日 · 战友牺牲",
        relay:"山路转移 → 坑道接护",
      };
      text(170,175,subtitles[state],"center");
    }
    if(["shelter","exposure","covered","carry","dress","night-route","station","many","supply","routine","medicine","stable",
      "night-duty","loss","song","remember","relay"].includes(state)){
      section();
      return;
    }
    if(state==="ridges"||state==="orientation"){
      path("M18 127L65 85L95 111L132 68L161 111L210 98L244 84L309 128Z","#927d5f",1.5,"#e7d6aa");
      if(state==="orientation"){
        text(132,64,"北 · 五圣山","center");
        text(133,114,"上甘岭 · 南麓","center");
        text(259,140,"南 · 金化","center");
        path("M136 70v23m-5-7 5 7 5-7",green,1.5);
      }else{
        veil(dot(66,88,5.5,rust)); veil(dot(244,86,5.5,rust),220);
        text(18,78,"西南 · 597.9高地","strong");
        text(180,76,"东南 · 537.7高地北山","strong");
        text(167,131,"两处高地 · 方位示意","center");
      }
      return;
    }
    if(state==="campaign"){
      path("M51 89H290",green,3);
      dot(51,89,5.2,rust); dot(290,89,5.2,rust);
      text(61,71,"10月14日","center"); text(280,71,"11月25日","center");
      text(171,124,"四十三天","big");
      return;
    }
    if(state==="two-songs"){
      rect(18,53,146,74,"#e8e8d5",green);
      rect(175,53,146,74,"#f1e1c5",rust);
      text(91,79,"1952 · 回忆","center"); text(248,79,"1956 · 影片","center");
      text(91,111,"《南泥湾》","center"); text(248,111,"《我的祖国》","center");
      return;
    }
    if(state==="film"){
      rect(22,55,108,77,"#e7e1c9",ink);
      rect(36,65,81,53,dark);
      path("M65 78l23 14-23 13Z",paper,1.2,paper);
    }else if(["account","clinic","family","museum"].includes(state)){
      rect(24,58,92,72,paper,soil);
      for(const y of [75,87,99,111])path("M36 "+y+"h65",soil,1.4);
      if(state==="clinic")path("M68 70v42m-19-21h38",green,5);
    }else{
      path("M21 122L58 83 73 102 108 65l26 58Z",soil,1.5,"#e6d5a9");
      dot(108,65,4.4,rust);
    }
    text(143,82,title,"strong");
    text(143,110,detail);
  }
  window.tourShangganlingStage={cards,draw};
})();
