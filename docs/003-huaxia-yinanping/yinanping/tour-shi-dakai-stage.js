(() => {
  "use strict";

  const cards={
    arrival:["archive","初到紫打地 · 北岸何时设防","北岸当时有没有清军？","骆秉章奏报称已设防；后出记述有异。"],
    siege:["archive","五月底至六月初 · 围困","北、西、南三面去路受阻","《清史稿》记士卒杀马、采树叶充饥。"],
    letter:["archive","石达开致骆秉章书 · 据《史学月刊》所引","石达开请宽免部众","信中的请求和清方后来怎样处置，分开看。"],
    accounts:["archive","清方两种记录 · 交涉起头的说法不同","到底是谁先提降？","清方许诺到什么程度，记载也有出入。"],
    detained:["archive","对读清方奏报、禀稿和地方志","石达开出营后被扣","不同记载提到洗马姑、凉桥一带。"],
    countsStart:["archive","到达紫打地 · 1863年5月","有研究估计三四万人","另有研究质疑清方夸大兵力。"],
    countsEnd:["archive","清方奏报 · 兵败后的两项说法","被遣散与被杀","这是事后所报，与初到时的兵力分开看。"],
    survivors:["memory","地方调查 · 沿河留居的线索","有人可能从遣散后留了下来","后人口述留下线索，缺完整的士卒名册。"],
    memory:["memory","比较方志与1985年实地调查","紫打地旧场与安顺场今镇","旧场1902年被水冲毁，确址有异说。"],
  };

  const comparisons={
    arrival:[["骆秉章奏报","北岸已有防守"],["后出笔记、研究","石军先到，清兵后到"]],
    accounts:[["骆秉章奏报","石达开求降"],["清方幕僚禀稿","清营派人来劝降"]],
    countsEnd:[["四千余人","发路票遣散"],["约两千人","在大树堡被杀"]],
    memory:[["紫打地旧场","旧场址有异说"],["今天的安顺场","移建后的新场"]],
  };

  const sequences={
    siege:["北岸阻渡","西侧封堵","南面断路"],
    letter:["致书总督","请宽免部下","愿自担死罪"],
    detained:["出营","被扣押","押往成都"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const wordsAt=(x,y,value,style="label")=>words(diagram,x,y,value,"tour-ql-"+style);
    const box=(x,width,style,index=0)=>{
      const node=svg(diagram,"rect",{x,y:74,width,height:43,rx:4,class:"tour-ql-"+style});
      move(node,[{opacity:.2,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:450,delay:index*130,easing:"ease-out"});
    };

    wordsAt(17,60,title,"title");
    if(comparisons[state]){
      comparisons[state].forEach(([heading,line],index)=>{
        const x=17+158*index;
        box(x,145,index?"paper":"warm",index);
        wordsAt(x+72,92,heading);
        wordsAt(x+72,108,line,"caption");
      });
    }else if(sequences[state]){
      sequences[state].forEach((entry,index)=>{
        const x=17+106*index;
        box(x,91,index===2?"warm":"paper",index);
        wordsAt(x+45,100,entry);
        if(index<2)path(diagram,"M"+(x+94)+" 95h9l-4-3m4 3-4 3","tour-ql-arrow");
      });
    }else{
      box(17,304,state==="countsStart"?"warm":"paper");
      wordsAt(170,100,state==="countsStart"?"到河边时，有研究采用清方约数":"沿河住下来的人，留下的是口述线索");
    }
    wordsAt(17,138,detail,"small");
  }

  window.tourShiDakaiStage={cards,draw};
})();
