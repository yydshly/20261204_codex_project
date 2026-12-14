(() => {
  "use strict";

  const cards={
    regency:["archive","1898年9月21日 · 戊戌政变","慈禧重新训政，光绪仍在帝位","朝政实权转到慈禧手中。"],
    island:["archive","瀛台 · 《国朝宫史》所记方位","三面临水，另有桥相通","瀛台原是宫中居处。"],
    sealed:["archive","1898年10月 · 内务府档案所记","瀛台的出入受到更严控制","桥南搭板棚，楼梯和各门陆续封堵。"],
    edict:["archive","1898年6月11日 · 《明定国是诏》","京师大学堂先办，作为各省的倡导","以经学为根基，也讲求实用西学。"],
    charter:["archive","1898年7月3日 · 首份大学堂章程","梁启超起草，孙家鼐负责筹办","中西并学 · 统辖各省学堂。"],
    restored:["archive","政变后 · 旧规恢复","裁撤过的旧衙门重新设置","士民上书的办法也被收回。"],
    exam:["archive","政变后 · 科举取士","策论改革被撤，恢复八股文","原先要求各地一体办学的做法也有调整。"],
    retain:["archive","1898年9月26日 · 停止变法后的谕旨","已办和拟办的学校，分别处理","据《京师大学堂档案汇编》所录谕旨整理。"],
    reason:["archive","1898年9月26日 · 明令继续筹办","为培植人才之地","谕旨保留了京师大学堂。"],
    work:["archive","景山东 · 四公主府改校舍","孙家鼐督办开学","用旧府办学，筹备教室、教习和学生。"],
    admissions:["archive","1898年12月31日 · 首次开学","办学规模比章程预拟的小","以仕学院等先行开学 · 数字据北京大学校史。"],
    subjects:["archive","1899年 · 开设新课程","经史之外，增加实学","格致是当时对部分自然科学知识的称呼。"],
    closure:["archive","1900年 · 八国联军侵占北京","大学堂因校舍被占停办","俄军、德军先后占据校舍。"],
    resumed:["archive","1902年 · 新章程","张百熙受命恢复大学堂","《钦定学堂章程》颁行各省。"],
    halls:["archive","1902年12月 · 复课","师范馆、仕学馆开学","同年设藏书楼。"],
    dates:["archive","1908年11月 · 宫廷留下的日期","相隔一天，两人先后去世","光绪逝于瀛台涵元殿。"],
    samples:["archive","死因检测 · 来自清西陵的材料","三类材料与环境样品比对","样品用作死因判断。"],
    findings:["archive","2008年 · 《清史研究》公布报告","课题组结论：砒霜中毒死亡","研究还检验了砷在遗存中的分布。"],
    limits:["retold","事后说法与检测的限度","不同回忆有不同指涉","现有检测无法确定是谁下令或给药。"],
    rename:["archive","1912年5月 · 更名","京师大学堂改为北京大学校","严复由大学堂总监督转任首任校长。"],
    red:["archive","1918年 · 沙滩一带","红楼落成，与学堂旧址相邻","沙滩后街是京师大学堂早期校址。"],
    site:["memory","今日寻迹 · 沙滩后街","京师大学堂建筑遗存","现存建筑照片 · 葉又嘉 / CC BY-SA 4.0"],
    rail:["memory","下一篇 · 回到1905年","西直门 · 京张铁路","京城西北侧的一座车站。"],
  };
  const groups={
    retain:[["京师、各省会","已在办的学校继续"],["府州县","拟办小学，由地方酌情"]],
    dates:[["11月14日","光绪去世"],["11月15日","慈禧去世"]],
    halls:[["师范馆","培养教员"],["仕学馆","培养政务人才"]],
    limits:[["推测一","慈禧授意"],["推测二","袁世凯参与"]],
    rename:[["京师大学堂","末任总监督严复"],["北京大学校","首任校长严复"]],
  };
  const sequences={
    work:["修校舍","聘教习","报名考试"],
    subjects:["算学","格致、化学","外语"],
    samples:["头发","遗骨","衣物"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-guangxu-"+style);
    const outline=(d,style,parent=art)=>path(parent,d,"tour-guangxu-"+style);
    const reveal=(node,index=0)=>move(node,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:520,delay:index*170,easing:"ease-out"});
    const sheet=(parent,x,y,width,height,style="sheet")=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-guangxu-"+style});
    text(art,17,60,title,"title");
    if(state==="site"){
      svg(art,"image",{x:18,y:70,width:112,height:78,href:"assets/tour/sources/guangxu-university-site.webp",preserveAspectRatio:"xMidYMid meet"});
      text(art,143,94,"今沙滩后街","text");
      text(art,143,119,"葉又嘉 / CC BY-SA 4.0","detail");
      return;
    }
    if(state==="admissions"){
      [["原拟","500人",204],["实招","160余人",68]].forEach(([label,value,width],index)=>{
        const y=74+index*32;
        const row=svg(art,"g",{"data-enrolment":value});
        text(row,18,y+14,label,"text");
        sheet(row,63,y,204,21);
        sheet(row,63,y,width,21,index?"actual":"planned");
        text(row,276,y+14,value,"text");
        reveal(row,index);
      });
    } else if(state==="island"||state==="sealed"){
      const water=sheet(art,17,73,146,61,"water");
      reveal(water);
      outline("M49 86h86v3H91v8h19v24H66V97h19v-8H49Z","island");
      outline("M89 88v11","bridge");
      if(state==="sealed"){
        const barrier=svg(art,"g",{"data-constraint":"封堵"});
        outline("M73 103h10m-5-5v10m17-5h10m-5-5v10","seal",barrier);
        reveal(barrier);
      }
      text(art,182,94,state==="sealed"?"楼梯、各门封堵":"北侧有桥","text");
      text(art,182,120,state==="sealed"?"不表示具体封堵点":"三面临水 · 方位示意","detail");
    } else if(groups[state]){
      groups[state].forEach(([label,value],index)=>{
        const x=17+index*154;
        const group=svg(art,"g",{"data-entry":label});
        sheet(group,x,74,145,54);
        text(group,x+9,95,label,"text");
        text(group,x+9,115,value,"detail");
        reveal(group,index);
      });
    } else if(sequences[state]){
      sequences[state].forEach((label,index)=>{
        const x=17+index*107;
        const step=svg(art,"g",{"data-step":label});
        sheet(step,x,76,91,48);
        text(step,x+45.5,105,label,"center");
        if(index)outline("M"+(x-14)+" 101h11l-4-3m4 3-4 3","line",step);
        reveal(step,index);
      });
    } else {
      const folio=svg(art,"g");
      outline("M17 79h43v58H17zM25 91h26m-26 11h24m-24 11h25m-25 11h21","line",folio);
      text(folio,76,110,detail,"detail");
      reveal(folio);
      return;
    }
    if(state!=="island"&&state!=="sealed")text(art,17,150,detail,"detail");
  }

  window.tourGuangxuStage={cards,draw};
})();
