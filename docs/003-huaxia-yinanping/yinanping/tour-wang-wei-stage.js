(() => {
  const cards={
    shore:["land","从贵州转到海南岛东南岸"],
    bike:["land","2001年3月31日 · 骑自行车回飞行大队"],
    air:["sea","4月1日上午 · 王伟和赵宇同批出任务"],
    number:["paper","王伟驾驶的飞机编号 · 81192"],
    collision:["sea","海南岛东南外海 · 两架飞机发生碰撞"],
    accounts:["paper","中美对事发经过和责任的说法有分歧"],
    missing:["sea","中方通报 · 王伟跳伞后失踪"],
    landing:["land","美方飞机紧急降落在海南"],
    tea:["paper","同日下午5点 · 阮国琴照常沏茶"],
    cold:["paper","茶渐渐凉了，王伟一直没有回来"],
    mobilize:["sea","飞机、船只和沿岸人员开始找人"],
    airsearch:["sea","飞机从空中看海面"],
    boats:["sea","救生船、渔船相继出动"],
    banks:["sea","有人沿海岸和岛礁搜寻"],
    fisher:["sea","4月4日傍晚 · 黎亚喜再次出海归来"],
    report:["land","黎亚喜在岸上告诉乡亲：找了一天一夜"],
    days:["paper","4月1日到14日 · 搜寻持续十四天"],
    stop:["paper","4月14日傍晚6点 · 大规模搜救结束"],
    quiet:["sea","海岸、岛礁和外海都没找到王伟"],
    honor:["paper","后来追授“海空卫士”称号"],
    school:["land","海南陵水 · 希望小学雕像前的纪念"],
    stele:["land","浙江湖州 · 凤凰一村的纪念碑"],
    flowers:["land","杭州安贤园 · 有人来献花"],
    wish:["paper","油画《夙愿》 · 画中的航母和飞行员"],
    models:["paper","有人把航母和飞机模型带去纪念"],
    memory:["paper","81192 · 后来人们记住的号码"],
    letters:["paper","两个人来往的书信留了下来"],
    book:["paper","2025年 · 书和家信在海口与读者见面"],
    photograph:["land","2025年 · 阮国琴举起王伟的照片"],
    "last-letter":["paper","2026年3月27日 · 她写给王伟的信"],
    saved:["paper","留给后来的人 · 书信、画和一杯茶"],
    next:["land","下一篇 · 2003年的广州"],
  };

  function draw({panel,state,svg,move}) {
    const ink="#445b54", blue="#587884", turquoise="#a2bec1";
    const paper="#f8ecd5", sand="#c6b18a", brown="#977b5a", clay="#8d5945", moss="#8f9f7e", pale="#d6e1ce", gold="#e2bc7e";
    const root=svg(panel,"g",{class:"tour-wang-search-illustration","aria-hidden":"true"});
    const g=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const at=(x,y,parent=root)=>g(parent,{transform:"translate("+x+" "+y+")"});
    const rect=(x,y,w,h,fill=paper,stroke=sand,parent=root)=>svg(parent,"rect",{x,y,width:w,height:h,fill,stroke,rx:2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function text(x,y,value,{size=14,fill=ink,parent=root}={}) {
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":650,"text-anchor":"middle"}).textContent=value;
    }
    const note=value=>text(170,151,value,{size:13});
    function rise(node,delay=0,x=0,y=6) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:580,delay,easing:"ease-out"});
    }
    function person(x,y,color,parent=root) {
      const h=g(at(x,y,parent));
      dot(0,-22,5.2,color,h);
      path("M0-15v16m-9-8 9-6 9 6M0 0l-6 10m6-10 6 10",color,"none",h,2.8);
      return h;
    }
    function plane(parent,color=blue) {
      path("M-30 1l18-4 9-8h6l-1 7 17-2 12 4-5 5-24 1-2 8h-6l-5-8Z",
        ink,color,parent,1.5);
    }
    function boat(parent,color) {
      path("M-26 0h53l-9 10h-33Z",ink,color,parent,1.8);
      path("M-13 0v-10H1l7 10M-5-10v-9",ink,paper,parent,1.4);
    }
    function waves() {
      rect(15,45,310,91,"#dce8e3",turquoise);
      path("M16 70q38 6 76 0t76 0 76 0 80 0v65H16Z",turquoise,"#bed2d0");
      path("M29 91q30-5 61 0t61 0m-108 23q30-5 61 0t61 0m25-11q31-5 62 0t62 0m-129 18q37-5 74 0",blue,"none",root,1.15);
    }
    function shore() {
      waves();
      path("M16 47h91l19 25-12 22 19 17-6 24H16Z",ink,moss);
      path("M109 98h29m-9 0v15",brown,"none",root,3);
    }
    function follow(d,painter,{style=clay,duration=2100,delay=0}={}) {
      const trail=path(d,style,"none",root,1.65,{"stroke-dasharray":"4 5"});
      const traveler=g(root,{"data-wang-wei-travel":state});
      painter(traveler);
      const length=trail.getTotalLength(),end=trail.getPointAtLength(length);
      traveler.setAttribute("transform","translate("+end.x+" "+end.y+")");
      const frames=Array.from({length:15},(_,i)=>{
        const p=trail.getPointAtLength(i*length/14);
        return {transform:"translate("+p.x+"px,"+(p.y-i%2)+"px)"};
      });
      move(traveler,frames,{duration,delay,easing:"ease-in-out"});
    }
    function paired(first,second) {
      [first,second].forEach(([title,caption],i)=>{
        const x=92+i*156,h=g();
        rect(x-66,53,132,76,i?pale:paper,sand,h);
        text(x,81,title,{size:16,parent:h});
        text(x,106,caption,{size:13,parent:h});
        rise(h,110+i*190);
      });
    }
    function letter(x,y,parent=root) {
      const h=g(at(x,y,parent));
      rect(-47,-26,94,52,paper,clay,h);
      path("M-46-25L0 1l46-26",clay,"none",h);
      return h;
    }
    function tea(warm) {
      path("M55 119h231m-195 7h155",sand,"none",root,2);
      path("M107 119q65-19 121 0-52 20-121 0Z",clay,paper);
      path("M123 78q49-12 96 0l-13 29q-35 16-70 0Z",ink,paper,root,2);
      path("M215 82q40-6 31 13-8 12-35 6",ink,"none",root,2.2);
      path("M122 77q48-7 97 0-46 15-97 0Z",sand,gold);
      if(warm) {
        const steam=g();
        path("M156 64q-9-9 2-17m19 19q-9-10 0-19m16 16q-7-8 3-16",blue,"none",steam,1.4);
        move(steam,[{opacity:0,transform:"translateY(6px)"},{opacity:.87,transform:"translateY(-4px)"},
          {opacity:.28,transform:"translateY(-10px)"}],{duration:1800});
      }
    }
    function remembrance({models=false}={}) {
      rect(16,47,308,88,pale,moss);
      path("M16 118q49-35 96-23t92-11 120 35v16H16Z",moss,moss);
      rect(143,63,55,59,paper,ink);
      path("M128 124h83m-78 5h74",ink,"none",root,2);
      const gifts=g();
      for(const [x,y] of [[109,122],[121,117],[116,127],[218,123]]) {
        path("M"+x+" "+(y+9)+"l3-8",ink,"none",gifts,1);
        dot(x+3,y,3.7,clay,gifts);
      }
      if(models){plane(at(250,118,gifts),blue);boat(at(66,116,gifts),gold);}
      rise(gifts,240);
    }
    function searchLine(d,parent=root) {
      const mark=path(d,clay,"none",parent,2.1,{pathLength:1});
      move(mark,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1100,easing:"ease-in-out"});
    }

    switch(state) {
      case "shore":
        paired(["贵州大窝凼","上一站 · 山里的天眼"],["海南陵水","这一站 · 海南东南岸"]);break;
      case "bike":
        rect(15,45,310,89,pale,moss);
        path("M16 124l64-17 39 6 59-22 146 6",moss,"none",root,4);
        follow("M53 118l75-13Q168 89 205 90t73-1",h=>{
          const figure=at(0,-7,h);
          for(const x of [-14,14])svg(figure,"circle",{cx:x,cy:6,r:8,fill:"none",stroke:ink,"stroke-width":1.7});
          path("M-14 6l14-14 14 14H-14L-2-10m10 3 5-10h6",ink,"none",figure,1.6);
          person(1,-8,clay,h);
        });
        note("据阮国琴回忆 · 离家路线示意");break;
      case "air":
        waves();
        plane(at(102,60),clay);plane(at(235,61),blue);
        text(103,98,"王伟");text(235,98,"赵宇");
        note("两人同批出任务 · 飞机为类别示意");break;
      case "number":
      case "memory": {
        const h=g();
        rect(75,51,190,80,paper,clay,h);
        text(170,99,"81192",{size:31,fill:clay,parent:h});
        rise(h);
        note(state==="number"?"王伟所驾飞机的编号":"后来用作纪念 · 引文另见阮国琴原信");
        break;
      }
      case "collision":
        waves();
        plane(at(105,64),clay);plane(at(239,64),blue);
        text(170,101,"两架飞机相撞",{size:16});
        note("仅示事发海域，不复原相撞动作");break;
      case "accounts":
        paired(["中方通报","公布事件和中方立场"],["美方材料","提出不同解释"]);break;
      case "missing": {
        waves();
        const canopy=g();
        path("M133 76q35-42 70 0h-70Z",ink,paper,canopy);
        path("M134 76l34 32 34-32m-34 0v32",blue,"none",canopy,1.3);
        dot(168,109,3.5,clay,canopy);
        rise(canopy,260,0,-10);
        note("据中方通报 · 跳伞后失踪");
        break;
      }
      case "landing":
        shore();plane(at(63,68),blue);note("公开记录 · 在海南紧急降落");break;
      case "tea":
      case "cold":
        tea(state==="tea");
        note(state==="tea"?"一杯白茶 · 下午五点沏好":"阮国琴回忆 · 茶凉了，人没回家");break;
      case "mobilize":
        waves();plane(at(112,57),blue);boat(at(104,105),clay);boat(at(235,116),gold);
        note("飞机与船只同时找 · 数量示意");break;
      case "airsearch":
        waves();
        follow("M63 61Q151 51 202 62T292 67",h=>plane(h,blue),{style:blue});
        note("飞机看海面 · 搜寻方向示意");break;
      case "boats":
        shore();
        follow("M128 103Q183 89 231 105T293 100",h=>boat(h,clay));
        note("救生船和民船继续找 · 航迹示意");break;
      case "banks":
        shore();
        searchLine("M48 51L94 52l15 20-10 23 25 14 8 24");
        path("M248 115l11-15 21-5 17 13-11 10Z",ink,moss);
        note("沿岸和岛礁也有人寻找");break;
      case "fisher":
        shore();
        follow("M294 103Q237 84 185 96T135 103",h=>boat(h,gold));
        note("黎亚喜回岸 · 渔船真实航迹不详");break;
      case "report":
        shore();
        rise(person(115,104,clay));
        rise(person(62,105,blue),180);
        rise(person(85,109,ink),260);
        note("回到新村镇一带 · 乡亲仍在等消息");break;
      case "days": {
        const markers=[[47,"4月1日"],[132,"4月4日"],[286,"4月14日"]];
        path("M47 93h239",sand,"none",root,2);
        markers.forEach(([x,label],i)=>{
          const h=g();
          dot(x,93,i===2?6.5:4.5,i===2?clay:blue,h);
          text(x,119,label,{parent:h});
          rise(h,i*235);
        });
        note("搜救持续十四天 · 时间节点");break;
      }
      case "stop":
        paired(["4月14日","第十四天"],["傍晚6点","大规模行动结束"]);break;
      case "quiet":
        waves();note("截至大规模搜救结束，仍未找到王伟");break;
      case "honor":
        paired(["搜寻结果","未找到王伟"],["后来","追授海空卫士称号"]);break;
      case "school":
      case "stele":
      case "flowers":
        remembrance({models:state==="flowers"});
        note({school:"陵水王伟希望小学 · 纪念",stele:"湖州凤凰一村 · 纪念碑",
          flowers:"杭州安贤园 · 鲜花与模型"}[state]);break;
      case "wish": {
        const h=g();
        rect(51,44,238,94,paper,brown,h);
        rect(59,52,222,78,"#b8ccd1",blue,h);
        path("M75 112l101-14 72 10-103 15Z",ink,blue,h,1.7);
        plane(at(158,80,h),paper);
        rise(h);note("按画作题意示意 · 非原画复制");break;
      }
      case "models":
        remembrance({models:true});note("模型是一份后来人的纪念");break;
      case "letters":
        rise(letter(111,90));rise(letter(218,98),260);note("夫妇往来的书信 · 信封示意");break;
      case "book":
        rect(72,52,195,82,paper,clay);
        path("M87 53v80m9-62h143m-143 45h143",sand,"none",root,1.2);
        text(170,100,"呼叫 81192",{size:22,fill:clay});note("阮国琴 · 海口新书分享");break;
      case "photograph": {
        const h=g();
        rect(129,54,82,73,paper,clay,h);
        rect(138,62,64,53,pale,ink,h);
        person(170,101,blue,h);
        rise(h,100,0,17);
        note("阮国琴在北京举起照片 · 示意");break;
      }
      case "last-letter":
        rise(letter(170,90));note("2026年3月27日 · 纪念信摘句随旁白出现");break;
      case "saved":
        paired(["记下的字","夫妇过去的家书"],["留下的物","画、照片和纪念信"]);break;
      case "next":
        paired(["杭州","王伟与海上搜寻"],["广州","下一篇 · 孙志刚"]);break;
    }
  }

  window.tourWangWeiStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
