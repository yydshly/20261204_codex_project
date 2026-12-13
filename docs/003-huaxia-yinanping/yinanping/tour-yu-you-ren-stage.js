(() => {
  const titles={
    "two-places":"故乡在西北 · 眼前隔着台湾海峡",
    courtyard:"陕西三原 · 于右任的少年时代",
    newspaper:"上海 · 《民立报》",
    office:"1931年 · 出任监察院院长",
    "move-government":"1949年 · 中央机构陆续迁台",
    flight:"1949年末 · 从重庆再到台北",
    family:"高仲林和长女留在大陆",
    blocked:"海峡分隔 · 当时没有公开探亲途径",
    wait:"到去世，都没有再回陕西三原",
    diary:"1962年1月 · 日记先记下身后心愿",
    "mountain-wish":"日记的设想 · 玉山、阿里山或台北近郊",
    draft:"一月下旬 · 一首歌写进钢笔日记",
    reorder:"日记里的数字 · 调整诗句次序",
    "verse-home":"《望大陆》· 钢笔日记节录",
    "verse-memory":"《望大陆》· 钢笔日记节录",
    death:"1964年11月10日 · 于右任病逝于台北",
    grave:"实际墓园 · 阳明山国家公园大屯山一带",
    orientation:"墓园朝向西北 · 它和故乡隔着海",
    print:"去世以后 · 报刊所载的两个题名",
    books:"1978年 · 国史馆、监察院等机构联合出版诗集",
    visits:"1987年 · 开始受理赴大陆探亲",
    exhibit:"2014年 · 原日记在西安交大博物馆展出",
  };
  const landscapes=new Set(["two-places","move-government","flight","family","blocked","wait","mountain-wish","grave","orientation","visits"]);
  const cards=Object.fromEntries(Object.entries(titles).map(([state,title])=>[
    state,[landscapes.has(state)?"landscape":"paper",title,"",""],
  ]));

  function draw({panel,state,svg,move,lines=[]}){
    const ink="#374842", blue="#436b7d", rust="#946048", moss="#8d9c83", paper="#fcf5df", muted="#b6a783";
    const root=svg(panel,"g",{class:"tour-yu-poem-illustration","aria-hidden":"true"});
    const group=()=>svg(root,"g",{});
    const rect=(x,y,width,height,fill=paper,stroke=muted,parent=root)=>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:2});
    const path=(d,stroke=ink,width=1.6,fill="none",parent=root,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function text(x,y,copy,kind="label",parent=root){
      const node=svg(parent,"text",{x,y,"text-anchor":"middle",class:"tour-yp-"+kind});
      node.textContent=copy;
      return node;
    }
    const reveal=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:450,delay,fill:"both"});
    const slide=(node,x,y,delay=0)=>move(node,[
      {transform:`translate(${x}px,${y}px)`,opacity:0},
      {transform:"translate(0,0)",opacity:1},
    ],{duration:750,delay,fill:"both",easing:"ease-out"});
    function flow(d,stroke=rust,duration=1000){
      const line=path(d,stroke,1.9,"none",root,{pathLength:1});
      move(line,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration,fill:"both"});
    }
    function mountains(){
      path("M24 105l22-28 13 6 21-30 22 35 12-6 27 23Z","#879280",1.3,"#c9ccb2");
      path("M181 107l20-24 17 7 29-37 18 17 9-4 42 41Z","#879280",1.3,"#c9ccb2");
      path("M26 109q36 8 77 2t64 1 78 1 71-4",moss,1.3);
    }
    function shores(a,b,{gap=false,back=false}={}){
      path("M17 97q18-11 34-6t23-10 24-2l19 25H17Z",moss,1.2,"#c9ccb2");
      path("M226 104l17-21 18 4 23-16 25 13 14 20Z",moss,1.2,"#c9ccb2");
      for(const dy of [5,13])path(`M121 ${93+dy}q21-7 44 0t53 0`,blue,1.2);
      dot(72,78,5,rust);
      dot(266,70,5,blue);
      if(gap){
        flow("M91 77l35-4m74-3 49 0",blue,850);
        path("M157 68l10 12m-8-1 9-12",rust,1.8);
      }else if(back){
        flow("M248 69Q163 53 94 76m5-6-5 6 8 3",blue);
      }else{
        flow("M89 77q85-22 161-8m-6-5 6 5-7 3");
      }
      text(75,128,a);
      text(266,128,b);
    }
    function book(x,y,w,h){
      const g=group();
      path(`M${x} ${y}q${w*.25} -7 ${w/2} 0q${w*.25} -7 ${w/2} 0v${h}q${-w*.25} -6 ${-w/2} 0q${-w*.25} -6 ${-w/2} 0Z`,
        muted,1.1,paper,g);
      path(`M${x+w/2} ${y}v${h}`,muted,1.2,"none",g);
      return g;
    }
    function sheet(x,y,w,h){
      const g=group();
      rect(x,y,w,h,paper,muted,g);
      for(const offset of [13,21,29]){
        path(`M${x+7} ${y+offset}h${w-14}`,muted,1,"none",g);
      }
      return g;
    }
    function verse(){
      const g=book(28,55,279,78);
      reveal(g);
      path("M57 92H280",muted,1.1);
      lines.forEach((part,i)=>{
        const isCurrent=i===lines.length-1;
        reveal(text(167,i?120:81,part,isCurrent?"verse":"verse-previous"),i*130);
      });
      text(168,149,"据1962年钢笔日记 · 网页排版","note");
    }
    switch(state){
      case "two-places":case "wait":
        shores("陕西三原","台北",{back:true});
        text(166,149,"指望乡方位","note");
        break;
      case "courtyard":
        mountains();
        path("M99 84l41-25 41 25ZM107 86v30h66V86M129 116V94h23v22",ink,1.5,"#e3d6b5");
        path("M224 107V69m0 11-18-14m18 14 15-13",moss,3);
        text(167,139,"三原 · 旧居与读书的地方");
        break;
      case "newspaper":
        slide(sheet(48,55,85,64),-20,0);
        slide(sheet(206,55,85,64),20,0,190);
        text(164,91,"《民立报》","verse");
        text(164,134,"上海办报");
        break;
      case "office":
        slide(sheet(57,59,61,53),-10,0);
        flow("M135 83H201m-7-4 7 4-7 4");
        slide(sheet(215,58,55,54),10,0,230);
        text(87,135,"上海办报");
        text(247,135,"1931年 · 监察院长");
        break;
      case "move-government":case "flight":
        shores(state==="flight"?"重庆":"大陆各地","台北");
        text(167,149,state==="flight"?"1949年末 · 航向示意":"1949年末 · 机构陆续迁台","note");
        break;
      case "family":
        shores("高仲林和长女","于右任 · 台北",{gap:true});
        text(166,149,"家人留在海峡两边","note");
        break;
      case "blocked":
        shores("大陆一侧","台湾一侧",{gap:true});
        text(167,149,"当时无公开赴大陆探亲手续","note");
        break;
      case "diary":case "draft":case "reorder": {
        const g=book(35,54,168,69);
        slide(g,0,13);
        for(const y of [74,86,98,110])path(`M49 ${y}h60m17 0h58`,muted,1.1);
        if(state==="reorder"){
          text(81,97,"2","year");
          text(158,97,"1","year");
          flow("M91 105Q124 131 157 106m-6 1 6-1-2 6",blue,700);
        }else{
          const pen=path("M199 97l50-41 6 8-50 39-11 4Z",ink,1.4,blue);
          slide(pen,12,-7,200);
        }
        text(263,101,state==="diary"?"写下身后心愿":state==="draft"?"写成一首歌":"调整段落顺序","note");
        text(169,146,"钢笔日记示意","note");
        break;
      }
      case "mountain-wish":
        mountains();
        reveal(dot(82,56,4,rust));
        reveal(dot(248,57,4,rust),240);
        text(81,125,"玉山或阿里山");
        text(251,125,"台北附近的高处");
        text(165,149,"日记所记意愿","note");
        break;
      case "verse-home":case "verse-memory":
        verse();
        break;
      case "death":
        rect(74,60,184,46,paper,muted);
        text(166,91,"1964 年 11 月 10 日","year");
        text(166,132,"于右任在台北病逝");
        break;
      case "grave":case "orientation":
        mountains();
        path("M208 111h83m-69 0 12-13h46m-44 0 10-11h28M248 87V73q11-10 23 0v14",ink,1.7,"#d9d5bf");
        if(state==="orientation"){
          flow("M240 87L135 56m5 7-5-7 9-2",blue);
          text(112,53,"西北","note");
        }
        text(167,137,"大屯山一带 · 墓园位置见地图");
        break;
      case "print":
        slide(sheet(53,54,98,62),-15,0);
        slide(sheet(182,54,98,62),15,0,160);
        text(102,101,"《国殇》","verse");
        text(230,101,"《望大陆》","verse");
        text(166,139,"报刊使用过的两个篇名","note");
        break;
      case "books":
        slide(book(46,54,126,69),0,10);
        text(239,89,"1978 年","year");
        text(239,119,"于右任先生诗集");
        break;
      case "visits":
        shores("大陆亲属","台湾居民",{back:true});
        text(167,149,"1987年 · 开始受理探亲","note");
        break;
      case "exhibit":
        rect(34,60,157,70,"#dddacf","#989987");
        slide(book(49,64,125,50),0,-13);
        text(250,88,"2014 年","year");
        text(250,115,"西安交大博物馆");
        text(114,146,"原册展出 · 画面为示意","note");
        break;
    }
  }

  window.tourYuYouRenStage={cards,draw};
})();
