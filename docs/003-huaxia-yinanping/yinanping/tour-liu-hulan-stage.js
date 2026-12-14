(() => {
  const cards={
    kunming:["paper","上一回 · 云南昆明","至公堂的讲演","地图由昆明转到山西","map"],
    village:["paper","1947年初 · 山西文水","汾河西面的云周西村","今刘胡兰村","map"],
    literacy:["paper","抗战时期 · 刘胡兰家","胡文秀教她认字","一边纺线，一边识字","literacy"],
    children:["paper","云周西村 · 儿童团","刘胡兰参加儿童团","从村里的孩子说起","group"],
    women:["paper","回到云周西村","任妇女救国会秘书","和乡亲一起做村里的事","group"],
    shoes:["paper","妇救会和村民","送公粮、做军鞋","帮忙的都是邻里","shoes"],
    member:["paper","1946年夏 · 村里","成为中共候补党员","继续做村里的工作","page"],
    plain:["paper","抗战胜利后 · 文水","阎锡山部由县城进到平川","东面是村庄，西面是山区","map"],
    hills:["paper","文水县委 · 1946年秋","部分干部向西上山","吕梁山区 · 去向示意","hills"],
    stay:["paper","云周西村 · 1946年秋","刘胡兰请求留下","继续和村里的人一起做事","group"],
    reprisal:["paper","1946年冬 · 云周西村","石佩怀被地方武装处死","阎锡山部和地主武装报复","timeline"],
    taken:["paper","1月8日 · 大象村","石三槐、石六儿等被带走","交通员和村里的民兵","group"],
    blocked:["paper","1月12日 · 云周西村","村口被封","上山安排未能成行","gate"],
    back:["paper","1月12日 · 两村之间","两人被带回云周西村","据同村人陈德和回忆","way"],
    neighbor:["paper","据吕梁地方记述","她到金钟嫂家暂避","只记在同村，确址未详","house"],
    gong:["paper","1月12日 · 村里","街上响起锣声","村民被叫往村南","gong"],
    gather:["paper","云周西村 · 大庙旁","从村里到村南","庙前是集合的地方","group"],
    ring:["paper","交给继母胡文秀 · 物件示意","一枚银戒指","三件随身物之一","ring"],
    cloth:["paper","交给继母胡文秀 · 物件示意","一块手帕","三件随身物之一","cloth"],
    tin:["paper","交给继母胡文秀 · 物件示意","一个万金油小盒","三件随身物之一","tin"],
    kept:["paper","胡文秀收下 · 物件示意","戒指、手帕、小盒","这些东西留了下来","objects"],
    witness:["paper","1月12日 · 村南大庙旁","村民被迫在场","有人的话见后来保留的供词","group"],
    testimony:["paper","山西省档案馆 · 供词介绍","有人出声护邻里","这是事后留下的记录","page"],
    roster:["paper","1947年1月12日 · 同村遇害者","","","roster"],
    loss:["paper","1947年1月12日 · 村南","刘胡兰也在当天遇害","一共七人","names"],
    "report-line":["paper","1947年《晋绥日报》· 记述","她拒绝了对方的要求","记者事后访到的话","page"],
    quote:["paper","《晋绥日报》2月6日刊 · 节录",undefined,undefined,"quote"],
    interview:["paper","新华社记者李宏森 · 云周西村","访问村民和区干部","从口述整理成报道","page"],
    news:["paper","1947年2月6日 · 晋绥日报","刘胡兰遇害的消息见报","报刊、回忆、供词分列","page"],
    compare:["paper","消息见报以后","三类材料可对读","报刊、供词、亲历回忆","compare"],
    museum:["paper","文水 · 刘胡兰纪念馆","七烈士纪念厅","馆区里的旧地可寻访","monument"],
    next:["paper","下一篇 · 1948年苏北赣榆","董力生推过一辆独轮车","从村里的遗物转到支前的车","cart"],
  };

  const names=["石三槐","石六儿","张年成","石世辉","刘树山","陈树荣"];
  function draw({panel,state,title,detail,text:quote,svg,move}) {
    const ink="#263f39", russet="#955139", olive="#527063", sand="#9b784e", tan="#e2cba2", cream="#fff7e3";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const path=(d,stroke=ink,fill="none",w=1.6)=>svg(g,"path",{
      d,stroke,fill,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const rect=(x,y,width,height,fill=tan,stroke=sand,rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill,stroke="none")=>svg(g,"circle",{cx,cy,r,fill,stroke});
    function write(x,y,value,kind){
      const text=svg(g,"text",{x,y,class:"tour-lh-"+kind});
      text.textContent=value;
      return text;
    }
    const fade=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:360,delay,fill:"both"});
    const ring=(x,y,r=10)=>svg(g,"circle",{cx:x,cy:y,r,fill:"none",stroke:"#65675c","stroke-width":5});
    const cloth=(x,y,w)=>path("M"+x+" "+y+"h"+w+"l-6 "+w+"h-"+(w-10)+"Z",sand,cream);
    const tin=(x,y,r)=>{dot(x,y+4,r,sand);return dot(x,y,r,r>17?russet:tan,sand)};
    function person(x,y,tone=olive){
      path("M"+(x-8)+" "+(y+6)+"q8-17 16 0",tone,tone);
      return dot(x,y-8,4,ink);
    }
    function page(x,y,w,h){
      rect(x,y,w,h,cream,sand);
      for(let i=1;i<4;i++){
        path("M"+(x+6)+" "+(y+i*9)+"h"+(w-12-(i%2)*4),i===1?russet:sand,"none",1);
      }
    }
    if(state==="roster"){
      panel.setAttribute("aria-label",cards.roster[1]+"："+names.join("、"));
      names.forEach((name,i)=>{
        const x=62+i%3*108,y=70+Math.floor(i/3)*42;
        fade(rect(x-44,y-17,88,32,cream,sand),i*140);
        fade(write(x,y+4,name,"name"),i*140);
      });
      return;
    }
    if(state==="quote"){
      path("M26 49H311",sand);
      write(170,93,quote,"quote");
      write(170,119,"事后报刊记录","credit");
      return;
    }
    path("M137 46V130","#c6b18e");
    switch(cards[state][4]){
      case "map":{
        path("M20 112Q46 82 73 93Q93 92 123 70",olive,"none",2.5);
        dot(26,109,4,russet);
        fade(dot(116,74,6,russet),240);
        break;
      }
      case "literacy":
        page(67,69,53,53);
        dot(38,93,16,cream,ink);
        path("M38 79V107M24 93H52M29 84l18 18M29 102l18-18M55 78l14-9",olive);
        break;
      case "group":
        person(36,108);person(70,109,russet);person(104,108);break;
      case "shoes":
        path("M24 111q28-6 35-32h18l3 39H26z",ink,olive);
        path("M43 117H80",sand,"none",2.5);break;
      case "hills":
        path("M15 114l28-37 22 28 18-37 41 46Z",olive,"#b8bc9e");
        path("M108 119H47m11-7-11 7 11 7",russet,"none",2);
        break;
      case "timeline":
        path("M22 98H115",sand,"none",1.8);dot(35,98,5,olive);fade(dot(103,98,7,russet),270);break;
      case "gate":
        path("M20 111V83h28v28m42 0V83h28v28",sand,tan,2.5);
        path("M49 100h42m-31-10 18 20",russet,"none",3);break;
      case "way":
        path("M28 74L112 115m-14 1 14-1-7-12",olive,"none",2);
        dot(28,74,5,russet);fade(dot(112,115,5,olive),300);break;
      case "house":
        rect(26,84,88,38);path("M18 87l52-27 54 27Z",ink,olive);
        rect(60,96,20,26,cream,sand);break;
      case "gong":{
        const gong=dot(67,94,24,tan,sand);
        dot(67,94,7,russet,sand);
        path("M32 73h70M43 73l9 7m40-7-9 7",ink);
        move(gong,[{opacity:1},{opacity:.6},{opacity:1}],{duration:640});
        break;
      }
      case "ring":
        fade(ring(73,97,20),0);break;
      case "cloth":
        fade(cloth(49,73,46),0);path("M73 74v41m-23-21h46",sand);break;
      case "tin":
        fade(tin(70,97,22),0);break;
      case "objects":
        fade(ring(29,94,11));fade(cloth(54,78,29),110);fade(tin(108,95,13),220);break;
      case "names":
        for(let i=0;i<7;i++)fade(dot(29+i%4*25,80+Math.floor(i/4)*25,4,i?olive:russet),i*90);
        break;
      case "page":
        page(36,62,71,64);break;
      case "compare":
        for(const x of [21,56,91])page(x,72,28,46);break;
      case "monument":
        path("M38 122V84h13V68h37v16h13v38Z",ink,tan);
        path("M30 124h79M60 86h20m-20 9h20m-20 10h20",olive);break;
      case "cart":
        dot(65,111,14,cream,ink);path("M31 96H97l20-7m-86 7 9-26 53 6 4 20Z",olive,tan,2.4);break;
    }
    write(148,79,title,"title");
    write(148,106,detail,"detail");
  }
  window.tourLiuHulanStage={cards,draw};
})();
