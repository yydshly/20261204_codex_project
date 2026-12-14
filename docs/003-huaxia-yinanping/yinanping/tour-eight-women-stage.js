(() => {
  "use strict";
  // The order follows the narration. Highlighting a name is not an assertion about where she stood.
  const members=[
    ["leng","冷云","指导员","当过老师，给战士们上课"],
    ["hu","胡秀芝","班长","第五军妇女团"],
    ["yang","杨贵珍","班长","父亲杨景春后来接受了调查组的访问"],
    ["an","安顺福","被服厂长","曾任第四军被服厂厂长，战友喊她安大姐"],
    ["guo","郭桂琴","战士","乳名菊花"],
    ["huang","黄桂清","战士","家在刁翎，家人也参加抗日"],
    ["li","李凤善","战士","来自林口龙爪镇，留下的生平材料很少"],
    ["wang","王惠民","战士","战友们叫她小王，牺牲时十三岁"],
  ];
  const cards={
    dated:["paper","周保中日记 · 1938年11月4日","这一天，记下战报","八个人的事发生在上个月"],
    october:["paper","两个时间 · 先后分清","十月，河边遇伏","十一月四日，记在日记里"],
    entry:["paper","周保中日记 · 节录"],
    question:["paper","日记只提到部分姓名","冷云等八人","另外的名字，后来怎样找回？"],
    basin:["archive","今水系 · 从林口县城向西北看","乌斯浑河是支流","在刁翎一带汇进牡丹江"],
    march:["archive","1938年 · 东北抗联第二路军","日伪军围攻，抗联西征","分兵以后，给养困难"],
    returning:["archive","关书范 · 第五军第一师","经海林回师","往刁翎一带找军部"],
    eight:["memory","此时随队的妇女团战士","八个人走到河边","她们原本做什么？"],
    names:["memory","今天纪念馆里讲到的八个人","八人名单","按讲述顺序"],
    four:["memory","同一支队伍 · 另外四名战士","四名战士","逐一点名"],
    ...Object.fromEntries(members.map(([key,name,role,note])=>[key,["memory",name+"  ·  "+role,name,note]])),
    writing:["memory","冷云 · 给战士们上课","烧焦的树枝当笔","剥开树皮，在树干上写字"],
    sew:["memory","安顺福 · 曾任第四军被服厂厂长","战友叫她安大姐","军衣和被子都要有人缝"],
    companion:["memory","徐云卿回忆 · 宿营时","小王等她回来","抱着她的胳膊才睡"],
    dawn:["paper","日记所记 · 渡河时遇伏","拂晓，东岸有伏兵","人物位置只示相对方向"],
    camp:["archive","据金世峰等人回忆 · 前一夜","西岸宿营","准备向东渡河"],
    rise:["archive","据战后记述 · 从夜里等到天亮","雨后水涨","当夜没能过去"],
    scout:["archive","战后记述 · 拂晓","金世峰先下水","为大家探路"],
    first:["archive","原先的打算 · 虚线示意","女战士先过河","大部队留在后面掩护"],
    willow:["archive","河边柳丛 · 方位示意","冷云等人先到水边","大部队还在后面"],
    attack:["archive","突袭 · 据战后调查示意","大部队突然遇袭","河水挡在身后"],
    bank:["archive","西岸 · 据战后调查示意","前面有追兵","身后是涨水的河"],
    withdraw:["archive","方位示意 · 上北下南","大队向西撤","要退进山林"],
    chase:["archive","方位示意 · 上北下南","追兵逼近大队","八人还在河边"],
    cover:["archive","掩护 · 据战后调查示意","河边开火","把追兵引向自己"],
    escape:["archive","两支队伍 · 一走一留","大队趁机突围","八人留在河岸"],
    rescue:["archive","战友回头接应 · 方向示意","接应受阻","没能把她们接出来"],
    stranded:["memory","河岸 · 据战后记述","八人仍被困在河边","弹药耗尽"],
    silence:["memory","1938年10月 · 乌斯浑河","八个人都牺牲了","日记没有记录最后的对白"],
    remember:["memory","八女投江 · 依纪念馆名单","八位女战士","姓名"],
    film:["performance","颜一烟编剧 · 电影《中华女儿》","银幕上的故事","以八女投江为原型"],
    fiction:["performance","电影改编 · 多人的经历","片中还写进了","其他抗联女战士的故事"],
    gallery:["memory","据温野回忆 · 早年的展厅","一幅画，一份简历","简历上只有冷云"],
    research:["paper","1962年 · 东北烈士纪念馆","从电影回到访谈","去找见过她们的人"],
    report:["paper","战报传来时 · 金世峰","曾被报作牺牲","后来查到的情况不同"],
    found:["memory","调查所得 · 金世峰","当年失散，后来改名","温野找到了他"],
    known:["memory","参谋能说出遭遇，却只认得冷云","冷云","还有七个名字要查"],
    brother:["memory","林口访查 · 亲属","冷云的哥哥","郑殿臣"],
    father:["memory","林口访查 · 亲属","杨贵珍的父亲","杨景春"],
    daughter:["memory","杨景春这才知道女儿也在其中","杨贵珍","班长"],
    stone:["memory","1982年 · 林口县","乌斯浑河畔立碑","三家子村西北"],
    flower:["memory","今天 · 河边的学生讲解员","一枝白菊","讲给下一位来访者听"],
    statue:["memory","1988年 · 牡丹江市江滨公园","八女群雕落成","纪念馆在群雕对面"],
    replica:["paper","纪念馆 · 日记复制展板","再读十一月四日","从冷云等八人，到八个姓名"],
    complete:["memory","今天 · 讲解员能一一念出的名字","名单","按讲述顺序"],
    rollCall:["memory","乌斯浑河畔 · 八位女战士","名单","按讲述顺序"],
    next:["paper","回到同年春天 · 四月二十九日","下一页日记","武汉 · 飞行员陈怀民"],
  };
  const passage=["dawn","camp","rise","scout","first","willow","attack","bank","withdraw","chase","cover","escape","rescue","stranded"];
  function draw({panel,state,title,detail,svg,words,move}){
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const green="#205d4f",ink="#263f39",sea="#416e82",umber="#93482f",sand="#ddd1b3";
    function text(x,y,s,cls="body"){
      words(g,x,y,s,"tour-eight-"+cls);
      return g.lastElementChild;
    }
    const line=(d,stroke=ink,width=1.5,attr={})=>svg(g,"path",{d,stroke,"stroke-width":width,fill:"none","stroke-linecap":"round","stroke-linejoin":"round",...attr});
    const dot=(cx,cy,fill,r=3)=>svg(g,"circle",{cx,cy,fill,r});
    const box=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const show=(n,delay=0,duration=480)=>move(n,[{opacity:0},{opacity:1}],{delay,duration,easing:"ease-out"});
    function trace(d,color){
      const n=line(d,color,2.5,{pathLength:100,"stroke-dasharray":"100"});
      move(n,[{strokeDashoffset:"100"},{strokeDashoffset:"0"}],{duration:1150,easing:"ease-in-out"});
    }
    const explain=(x=131)=>{
      text(x,77,title,"title");
      show(text(x,105,detail),120);
    };
    const index=members.findIndex(([key])=>key===state);
    if(index>=0||["names","remember","known","daughter","complete","four","rollCall"].includes(state)){
      const focus=state==="known"?0:state==="daughter"?2:index;
      panel.setAttribute("aria-label",cards[state][1]+"。"+(focus<0?members.map(m=>m[1]).join("、"):members[focus][3]));
      members.forEach(([key,name],i)=>{
        const x=13+i%4*80,y=44+Math.floor(i/4)*34;
        const pick=i===focus;
        const active=pick||(state==="four"&&i>=4);
        const cell=box(x,y,73,29,active?green:"#fbf5e7",active?green:sand);
        if(pick)cell.dataset.activeName=name;
        const label=text(x+36,y+20,state==="known"&&i!==0?"待访":name,active?"chosen":"name");
        if(pick)show(label);
      });
      const bottom=focus>=0&&state!=="known"&&state!=="daughter"?members[focus][3]:
        state==="known"?detail:state==="daughter"?"父亲杨景春 · 女儿杨贵珍":"姓名据牡丹江纪念馆讲解，按本篇出场排列";
      text(170,128,bottom,"foot");
      return;
    }
    if(state==="entry"){
      text(23,75,"「"+title,"quote");
      show(text(104,108,detail+"」","quote"),280);
      return;
    }
    const step=passage.indexOf(state);
    if(step>=0){
      // Relative positions only. No assumed crossing point, troop counts or last movements.
      const river="M106 44C85 73 125 85 105 135";
      line(river,"#b3ced1",step===2?31:17);
      line(river,sea,1.3);
      text(12,56,"西 · 林","small");text(125,56,"东岸","small");
      line("M9 70l8-11 7 11 6-7 8 7",green,1.2);
      text(101,130,"河","small");
      if(step===0||step>=6){ dot(132,68,umber,5);text(119,112,"敌军","small"); }
      if(step===0||step===6||step===7)trace("M127 69L64 78l7-6m-7 6 8 3",umber);
      if(step===3)show(dot(103,88,green,4));
      if(step===4)line("M87 91L145 91l-6-5m6 5-6 5",green,2,{"stroke-dasharray":"4 4"});
      if(step<=10){
        const x=step<8?54:30;
        box(x-5,76,10,10,green);
        text(x-18,107,"大队","small");
      }
      if(step===8||step===9||step===10)trace("M65 81H24l6-5m-6 5 6 5",green);
      if(step===9)trace("M125 69L71 78l6-5m-6 5 7 3",umber);
      if(step>=5){
        dot(85,90,green,5);text(64,111,"八人","small");
        if(step===10||step===11||step===13)trace("M129 71L92 86l5-7m-5 7 8 1",umber);
      }
      if(step===12){
        box(15,77,10,10,green);text(9,107,"大队","small");
        trace("M20 82L54 85l-6-5m6 5-6 4",green);
        line("M62 69L58 96",umber,3);
      }
      explain(165);
      text(165,127,"河岸方位示意","small");
      return;
    }
    if(state==="basin"){
      line("M37 126Q48 100 41 75T53 46",sea,5);
      trace("M109 122L88 95L75 91L42 76l10-1m-10 1 4 9",sea);
      text(60,55,"牡丹江","small");text(55,110,"乌斯浑河","small");
    }else if(["silence","returning","march"].includes(state)){
      for(let i=0;i<4;i++){
        const y=76+i*9;
        show(line("M19 "+y+"q20-10 46 0t48 0",sea,1.6),i*110);
      }
      if(state==="returning")trace("M26 101L92 54l-8 1m8-1-3 8",green);
      if(state==="march")trace("M107 61H23l7-5m-7 5 7 5",green);
    }else if(state==="film"||state==="fiction"||state==="gallery"){
      box(17,56,94,65,ink);
      box(22,66,84,45,"#e6dbbf");
      if(state!=="gallery")for(let i=0;i<9;i++)for(const y of [59,114])box(21+10*i,y,6,4,sand);
      line("M23 102l24-23 17 11 9-6 30 18",green);
      line("M23 104q22-5 42 0t36 0",sea,2);
    }else if(state==="writing"||state==="sew"){
      box(29,55,69,65,"#e8d9b7","#ae9669");
      if(state==="writing"){
        line("M44 76h38m-38 12h28m-28 12h22",green);
        trace("M68 107l36-50",ink);
      }else{
        line("M42 61v52h48",umber,2,{"stroke-dasharray":"3 5"});
        line("M52 105l36-40q26-23 19 4t-6 23",green);
      }
    }else if(["stone","flower","statue"].includes(state)){
      if(state==="statue"){
        for(let i=0;i<8;i++){
          const x=22+i*12,y=81-Math.sin(i*.43)*17;
          show(dot(x,y,green,4),60*i);
          show(line("M"+x+" "+(y+8)+"V104",green,8),60*i);
        }
      }else{
        box(44,53,36,55,"#b7b5a0",green);
        line("M53 64h18m-18 7h18",green);
        if(state==="flower"){
          line("M103 105L90 83",green,2);
          for(let i=0;i<8;i++)dot(90+7*Math.cos(i*Math.PI/4),82+7*Math.sin(i*Math.PI/4),"#fff",4).setAttribute("stroke","#cbc5ad");
          dot(90,82,"#c49343",5);
        }
      }
      line("M17 111H117",green,4);
    }else if(["eight","companion","brother","father"].includes(state)){
      const count=state==="eight"?8:2;
      for(let i=0;i<count;i++){
        const x=count===8?28+i%4*24:45+i*35,y=count===8?67+Math.floor(i/4)*30:83;
        show(dot(x,y,green,count===8?6:11),i*75);
      }
      if(count===2)line("M46 104Q62 113 81 104",umber);
    }else{
      box(29,50,69,72,"#fff9e9","#9b8761");
      line("M41 51v70","#bf8365");
      for(let i=0;i<4;i++)show(line("M51 "+(82+9*i)+"h"+(i===3?18:35),"#a89979"),i*80);
      text(49,72,state==="dated"?"11.4":state==="october"?"10月":state==="next"?"4.29":"记","date");
    }
    explain();
  }
  window.tourEightWomenStage={cards,draw,members};
})();
