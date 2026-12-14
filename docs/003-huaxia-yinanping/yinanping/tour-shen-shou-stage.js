(() => {
  "use strict";
  const cards={
    portrait:["paper","苏州吴县 · 手艺从家里学起","沈云芝，后来用名沈寿","1919年刊本留有她的肖像。"],
    inscription:["archive","1905年 · 绣品旁的俞樾题跋","她已奉命进京做绣科教习","上海博物馆藏《刺绣花鸟图》。"],
    exhibition:["archive","1910年 · 南京南洋劝业会","张謇从展品认识沈寿的手艺","她展出意大利皇后像，也辨认旧绣品上的针法。"],
    school:["archive","1914年 · 长江北岸的南通","学刺绣，也学一门谋生手艺","女工传习所招收学生，设教习授绣。"],
    teachers:["archive","女工传习所 · 参与教学的人","沈寿、沈立和沈粹缜","各自参与授绣，留下的作品也有各自署名。"],
    students:["archive","第一届研究班 · 南通博物苑展陈记录","毕业合影留下了教习和学员","个人毕业后的去向需要另查名册与个人材料。"],
    light:["stitch","针路示意 · 仿真绣","先看一片叶子的亮面和暗面","图示以叶为例，绣法见《雪宧绣谱》。"],
    first:["stitch","针路示意 · 选丝线","明暗不同，配不同深浅的丝线","先分深浅，再用针脚把色阶接起来。"],
    stitch:["stitch","针路示意 · 分批走针","后一批针接着前一批","用抢针分批衔接，避免深浅突然断开。"],
    shading:["stitch","针路示意 · 深浅相接","线头交错，让颜色顺着叶面过渡","刺绣图示中的线色和数量只为说明原理。"],
    embroidery:["paper","光绪年间 · 上海博物馆藏","沈寿《刺绣花鸟图》","放大可比对树干和翎毛处的线色。"],
    dictation:["archive","病中 · 在能讲话的时候","沈寿口述，张謇随讲随记","写下能够讲清的针法和用色办法。"],
    pace:["archive","据张謇《雪宧绣谱》序","口述和笔录分多次完成","有时一天一两条，有时两三天一条。"],
    proof:["archive","据张謇《雪宧绣谱》序","笔录后再问，再改","稿子经过多次核对与修改。"],
    tools:["archive","《雪宧绣谱》 · 绣备与绣引","从绣架、剪子讲到剪线、接线","工具和针脚本来都要在手边一一试过。"],
    rest:["archive","《雪宧绣谱》 · 绣节","绣一阵，记得起身走一走","沈寿把自己长时间伏案的经验留给学绣者。"],
    manual:["paper","1919年7月 · 《妇女杂志》","《雪宧绣谱》连载刊页","吴县沈寿述 · 南通张謇著。"],
    parrot:["memory","南通传习所 · 教习与作品","姐姐沈立续任所长，曾绣《鹦鹉图》","作品上留有张謇赠梅兰芳的题词。"],
    peach:["memory","南通传习所 · 教习与作品","侄女沈粹缜留下《碧桃画眉》","她的名字也随绣品留下来。"],
    legacy:["memory","今天 · 濠河畔的后期校舍","传习所旧址成为沈绣博物馆","传人继续发展双面绣等绣法。"],
  };
  const notes={
    inscription:[["题跋","1905年俞樾题字"],["线索","沈寿进京教绣"]],
    exhibition:[["展品","意大利皇后绣像"],["识绣","从针法辨认旧作"]],
    school:[["张謇","创办女子职业学校"],["沈寿","主持并教授刺绣"]],
    teachers:[["沈寿","所长、教习"],["沈立","姐姐、教习"],["沈粹缜","侄女、教习"]],
    students:[["教习","当面示范针法"],["学员","跟着选线、落针"]],
    dictation:[["沈寿","把一针一线讲清"],["张謇","逐条分类笔录"]],
    pace:[["快时","一天一两条"],["慢时","两三天一条"]],
    proof:[["写下","分类成稿"],["问对","同沈寿核对"],["修改","反复改稿"]],
    tools:[["绣备","绣架、绣绷、剪子"],["绣引","剪线、接线、理线"]],
    rest:[["落针","久坐做工"],["歇针","起身活动"]],
    parrot:[["续任","沈立主持传习所"],["留存","《鹦鹉图》及题词"]],
    peach:[["教习","沈粹缜"],["留存","《碧桃画眉》"]],
    legacy:[["旧址","南通沈绣博物馆"],["传人","发展双面绣等方法"]],
  };
  const images={
    portrait:["shen-shou-portrait.webp","清末绣工沈寿的肖像","《治家全书》· 1919年"],
    embroidery:["shen-shou-flower-bird.webp","看羽毛和树干的晕色","上海博物馆 · 花鸟图之一"],
    manual:["shen-shou-manual.webp","《雪宧绣谱》连载原页","《妇女杂志》· 第五卷第七号"],
  };
  const stages={light:0,first:1,stitch:2,shading:3};
  const threadColors=["#ddc477","#a69b58","#596948"];

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-shen-shou-"+style);
    const sheet=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-shen-shou-sheet"});
    text(art,17,59,title,"title");
    const enter=(item,delay=0)=>move(item,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:480,delay,easing:"ease-out"});
    if(images[state]){
      const [file,label,credit]=images[state];
      const item=svg(art,"g",{"data-shen-evidence":state});
      sheet(item,16,69,108,82);
      svg(item,"image",{x:22,y:72,width:96,height:76,href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet"});
      text(art,136,90,label,"label");
      text(art,136,114,credit,"detail");
      text(art,136,137,"可放大查看","detail");
      enter(item);
      return;
    }
    if(Object.hasOwn(stages,state)){
      const step=stages[state];
      const leaf=svg(art,"g",{"data-shen-stitch":state});
      sheet(leaf,17,68,160,77);
      path(leaf,"M29 125Q52 79 105 79Q128 78 160 92Q138 118 108 129Q71 145 29 125Z","tour-shen-shou-leaf");
      path(leaf,"M31 126Q91 103 160 92","tour-shen-shou-vein");
      for(let batch=0;batch<step;batch++){
        const g=svg(leaf,"g",{"data-thread-batch":batch+1});
        for(let index=0;index<9;index++){
          const x=43+10*index;
          const y=111-(10-4*batch)*Math.sin(index/9*Math.PI/2)+7*batch;
          const dx=15-batch*2;
          const dy=-13+index*.8;
          const thread=svg(g,"path",{d:`M${x} ${y}q${dx/2} ${dy*.3} ${dx} ${dy}`,stroke:threadColors[batch],
            "pathLength":1,class:"tour-shen-shou-thread"});
          if(batch===step-1)move(thread,[{strokeDashoffset:1},{strokeDashoffset:0}],
            {duration:420,delay:55*index,easing:"ease-out"});
        }
      }
      const description=[["亮面","暗面"],["浅色线","深色线"],["前一批","后一批"],["颜色相接","深浅渐变"]][step];
      description.forEach((label,i)=>{
        svg(art,"circle",{cx:197,cy:84+23*i,r:5,fill:threadColors[2*i]});
        text(art,209,88+23*i,label,"label");
      });
      text(art,185,138,"叶面和针路 · 局部示意","detail");
      return;
    }
    const rows=notes[state];
    const width=rows.length===3?97:147;
    rows.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const group=svg(art,"g",{"data-shen-card":label});
      sheet(group,x,72,width,53);
      text(group,x+8,92,label,"label");
      text(group,x+8,113,description,"detail");
      enter(group,index*120);
    });
    text(art,17,149,detail,"detail");
  }
  window.tourShenShouStage={cards,draw};
})();
