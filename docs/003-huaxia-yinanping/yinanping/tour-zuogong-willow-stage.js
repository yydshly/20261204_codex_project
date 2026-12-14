(() => {
  "use strict";

  const cards={
    haulers:["archive","西征粮饷 · 据《新疆图志》所引奏报","粮仓之间，要靠人和车驮","小图示意怎么交接，人数和车驮数量未绘。"],
    watering:["archive","兰州东路 · 据左宗棠书牍","三伏期间，还要接着浇水","带苦味的水不宜混用。图画示意栽护。"],
    poem:["archive","杨昌浚诗 · 1879年经嘉峪关","诗中的“三千里”","沿路经历写入诗，并无逐段测量记录。"],
    loss:["archive","晚清《甘棠遗泽》题跋所记","有些树被盗伐","路旁一度留下空缺。"],
    replant:["archive","晚清的补植与巡看","树栽回去，还得管","杨昌浚命人补种，派兵丁巡护。"],
    print:["archive","《点石斋画报》 · 《甘棠遗泽》","走驿道的人，走在柳荫里","下图示意画报所描绘的驿道和行人。"],
    register:["archive","1935年 · 甘肃省《保护左公柳办法》","逐棵挂牌，按路段分给人照看","县里编号；乡、保、甲分段负责。"],
    duties:["archive","1935年 · 护柳实行办法","有人补栽，有人负责浇水","县政府负责补齐，附近住户照料。"],
    enforce:["archive","甘肃旧档 · 隆德盗卖柳树案","砍了树，还要查办、补种","地方档案记有人借处理枯树盗卖。"],
    survey:["memory","2024年 · 今甘肃泾川","一棵古树，一份记录","挂牌和普查覆盖多类古树，左公柳是其中之一。"],
  };

  const flows={
    haulers:["河西筹粮","肃州交接","出关转运"],
    register:["按顺序编号","按路段管护","县里派人查验"],
    duties:["缺树处补栽","附近住户浇水","地方督查"],
    enforce:["查办盗卖","补植新苗","保护成活"],
    survey:["普查","登记树籍","更新保护牌"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,style="label")=>words(art,x,y,value,"tour-ql-"+style);
    const stroke=(d,style="ink")=>path(art,d,"tour-ql-"+style);
    const reveal=(node,index=0)=>move(node,[{opacity:.18,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:620,delay:index*175,easing:"ease-out"});
    function willow(x,y,{cut=false,order=0,scale=.74}={}){
      const group=svg(art,"g",{transform:"translate("+x+" "+y+") scale("+scale+")",class:"tour-willow-tree"});
      const ink=svg(group,"g");
      path(ink,cut?"M-6 0L-4-10H5L7 0Z":"M-3 0Q3-15-1-29M0-20Q-17-27-22-19Q-24-12-25-9M0-25Q12-36 23-23Q27-18 26-12M-3-30Q-9-39-19-33Q-24-31-26-25M-1-30Q4-43 14-38Q22-34 25-29M-6-26Q-12-27-17-19L-18-11M5-29Q15-30 16-16L17-10",
        cut?"tour-willow-stump":"tour-willow-branch");
      reveal(ink,order);
    }
    function ground(){
      stroke("M17 115Q95 110 171 115T320 115");
      stroke("M24 123Q105 118 180 123T314 121","arrow");
    }

    label(17,61,title,"title");
    if(flows[state]){
      flows[state].forEach((word,i)=>{
        const x=17+i*106;
        reveal(svg(art,"rect",{x,y:77,width:92,height:31,rx:4,class:"tour-ql-"+(i===2?"warm":"paper")}),i);
        label(x+46,98,word);
        if(i<2)stroke("M"+(x+94)+" 93h9l-4-3m4 3-4 3","arrow");
      });
    }else if(state==="poem"){
      stroke("M25 106H140M190 106H312");
      label(81,98,"写在诗里的路");
      label(251,98,"写进档案的树");
      label(165,103,"≠");
    }else{
      ground();
      [62,126,209,275].forEach((x,i)=>willow(x,112,{cut:state==="loss" || (state==="replant"&&i===1),order:i}));
      if(state==="watering"){
        const water=svg(art,"g",{class:"tour-willow-water"});
        path(water,"M167 78q15 3 23 13m-15 1 2 4m4-1 2 5m4-1 2 4","tour-willow-drop");
        reveal(water,2);
      }else if(state==="print"){
        stroke("M171 103a3 3 0 1 1 .01 0m-1 2-2 8-4 5m4-5 6 5m-5-11 7 2");
      }
    }
    label(17,139,detail,"small");
  }

  window.tourZuogongWillowStage={cards,draw};
})();
