(() => {
  "use strict";

  const cards = {
    learn:["archive","甲午战败后 · 湖南浏阳","谭嗣同提倡新学","先在家乡召集同道。"],
    renBook:["archive","1896—1897年 · 《仁学》","写书的人，在南京候补做官","图为谭嗣同旧照。"],
    renIdea:["archive","《仁学界说》· 字句节录","仁以通为第一义","从中外、上下、男女、人我四处讲“通”。"],
    school:["archive","1897年 · 时务学堂","在学堂教新知识","梁启超在长沙任教。"],
    society:["archive","1898年 · 南学会","在孝廉堂讲学、答问","有时局、西学，也有经书。"],
    paper:["archive","长沙 · 南学会与《湘报》","从现场答问，到报纸刊载","《湘报》刊有讲稿与答问。"],
    edict:["archive","1898年6月11日 · 《明定国是诏》","光绪发诏，启动维新","办学堂，讲求可用于实务的西学。"],
    appointments:["archive","1898年9月5日 · 参与新政","四人奉命到军机处办事","任命信息整理。"],
    memorials:["archive","军机处 · 章京的工作","读奏折，整理意见","按史料整理的工作环节。"],
    coup:["archive","1898年9月21日 · 戊戌政变","慈禧重新训政","光绪失去实权，新政中断。"],
    handover:["retold","梁启超《谭嗣同传》· 事后记述","谭嗣同把写过的文字交给友人","物件按记述示意。"],
    choice:["retold","政变后 · 两人的去留","梁启超东行，谭嗣同留京","谭嗣同随后被捕。"],
    attribution:["retold","《狱中题壁》· 记述与传抄","传记写题壁，日记录转闻","两份文字都需放回各自的记录方式。"],
    variants:["retold","《狱中题壁》· 首句异文","同一句，两个传本","是否在墙上题写及原字仍有争议。"],
    six:["archive","1898年9月28日 · 菜市口","六人同日遇害","后来合称戊戌六君子。"],
    yokohamaPrint:["archive","1899年 · 日本横滨","梁启超在《清议报》刊《仁学》","副本早在谭嗣同生前留下。"],
    versions:["archive","1899年 · 两座城市，两种传本","《仁学》分别在两地刊行","两版文字有出入。"],
    yingtai:["archive","政变以后 · 中南海瀛台","光绪被幽禁于瀛台","下一篇 · 光绪与京师大学堂。"],
  };

  const steps = {
    paper:["讲会","问答","《湘报》"],
    memorials:["收到奏折","整理意见","拟议处理"],
    handover:["所著书","诗文稿","一箧家书"],
  };
  const rows = {
    renIdea:[["中外","上下"],["男女","人我"]],
    appointments:[["谭嗣同","杨锐"],["刘光第","林旭"]],
    variants:[["梁启超《谭嗣同传》","望门投宿思张俭"],["唐烜《留庵日钞》","望门投宿怜张俭"]],
    six:[["谭嗣同","杨锐","刘光第"],["林旭","杨深秀","康广仁"]],
    versions:[["横滨","《清议报》"],["上海","《亚东时报》"]],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,className)=>words(parent,x,y,value,"tour-tan-"+className);
    const appear=(node,index)=>move(node,[{opacity:.15,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:500,delay:index*170,easing:"ease-out"});
    if(state==="renBook"){
      svg(art,"image",{x:18,y:45,width:54,height:102,href:"assets/tour/sources/tan-sitong-portrait.webp",preserveAspectRatio:"xMidYMid meet"});
      text(art,87,73,"《仁学》","title");
      text(art,87,96,"南京候补期间 · 读书著述","detail");
      text(art,87,126,detail,"detail");
      return;
    }
    text(art,17,60,title,"title");
    if(steps[state]){
      steps[state].forEach((label,index)=>{
        const x=17+index*107;
        const step=svg(art,"g",{"data-step":label});
        svg(step,"rect",{x,y:77,width:90,height:39,rx:3,class:"tour-tan-sheet"});
        path(step,"M"+(x+17)+" 105h56","tour-tan-rule");
        text(step,x+45,99,label,"center");
        if(index)path(step,"M"+(x-14)+" 96h11l-4-3m4 3-4 3","tour-tan-connector");
        appear(step,index);
      });
    } else if(rows[state]){
      const paired=state==="variants"||state==="versions";
      rows[state].forEach((values,index)=>{
        const x=17+index*154;
        const sheet=svg(art,"g",{"data-variant":values[0]});
        svg(sheet,"rect",{x,y:73,width:145,height:55,rx:3,class:"tour-tan-sheet"});
        values.forEach((value,line)=>text(sheet,paired?x+9:x+72.5,
          yForRow(values.length,line),value,paired&&line===0?"source":paired?"ink":"center"));
        appear(sheet,index);
      });
    } else {
      const sheet=svg(art,"g");
      path(sheet,"M18 81h43v52H18zM25 91h28m-28 10h24m-24 10h28m-28 10h22","tour-tan-document");
      text(sheet,77,104,detail,"detail");
      appear(sheet,0);
      return;
    }
    text(art,17,147,detail,"detail");
  }

  function yForRow(count,line){
    return count===3 ? 89+16*line : 94+20*line;
  }

  window.tourTanSitongStage={cards,draw};
})();
