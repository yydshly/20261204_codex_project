(() => {
  "use strict";

  const cards={
    context:["archive","1936年例 · 东北","哈尔滨、珠河都在日本占领之下","长春是当时伪满洲国的都城。"],
    work:["archive","1930年代 · 珠河","从城市工作转到乡村抗日","赵一曼是她到东北后使用的名字。"],
    villagers:["archive","1934年 · 珠河铁道北","农民会里有青年参加游击队","抗日活动与乡村组织相连。"],
    caught:["archive","1935年11月 · 春秋岭一带","赵一曼负伤后被俘","图点标活动与被俘一带。"],
    ward:["archive","哈尔滨 · 医院","负伤者被安排监视治疗","治疗期间有警士轮流看守。"],
    nurse:["archive","哈尔滨市立医院 · 护理","韩勇义是给她护理的护士","后来筹过出逃路费。"],
    watch:["archive","哈尔滨市立医院 · 看守","董宪勋是受派来看守的警士","后来帮她找到抬轿和接应的人。"],
    decision:["archive","1936年 · 病房","两个人决定帮她回到队伍","她的腿伤当时还没有好。"],
    fare:["archive","出逃前 · 费用","韩勇义帮忙筹路费","家属回忆与公开史料均记她参与。"],
    carry:["archive","出逃前 · 轿子","董宪勋与亲友参与准备","腿伤未愈，途中需要有人抬。"],
    leave:["archive","1936年6月28日夜 · 哈尔滨","两个人把赵一曼带出医院","从医院上车，出城再换轿。"],
    crossing:["archive","出城以后 · 阿什河以东","亲友接应，魏玉恒赶马车","接应细节据赵一曼孙女的叙述。"],
    intercept:["archive","1936年6月30日 · 李家屯附近","没到游击区，日伪警察追上了","阿城往宾县方向，按大致区域定位。"],
    dong:["archive","再次被捕 · 帮忙的人","董宪勋受刑后死在狱中","据家属回忆及公开史料。"],
    han:["archive","再次被捕 · 帮忙的人","韩勇义被判刑，后来病逝","据家属回忆及公开史料。"],
    letter:["paper","1936年8月2日 · 去珠河的列车","她从押送者手里借来纸笔","信写给小名宁儿的陈掖贤。"],
    archive:["paper","1936年 · 珠河","日文档案里留下了信的内容","孩子在当时没有收到这封信。"],
    japanese:["paper","1936年 · 日文报告","写给孩子的话留在档案里","滨江省警务厅的报告为日文。"],
    translation:["paper","后来 · 中文回译","档案中的信重新译成中文","现行释文从日文记录回译。"],
    copy:["paper","1957年前后 · 哈尔滨","陈掖贤手抄他看到的中文信","抄本上的字是儿子的笔迹。"],
    collection:["memory","今天 · 北京","儿子的抄本进入家书博物馆","哈尔滨是他看到信和抄信的地方。"],
    portrait:["memory","约1930年 · 母子合影","画面里的宁儿还被母亲抱着","可点开查看东北烈士纪念馆提供的旧照。"],
    memories:["memory","今天 · 相关地点","哈尔滨、北京、宜宾","三处分别关联档案、抄本和故乡。"],
  };
  const rows={
    context:[["长春","伪满洲国都城"],["哈尔滨","城市与铁路"],["珠河","今尚志市"]],
    work:[["哈尔滨","工人、妇女工作"],["珠河","组织抗日"]],
    villagers:[["农民会","乡村动员"],["游击队","青年参加"]],
    caught:[["春秋岭一带","负伤后被俘"],["后来","押到哈尔滨"]],
    ward:[["哈尔滨","市立医院"],["治疗期间","派警士监视"]],
    nurse:[["韩勇义","医院护士"],["决定帮忙","后来筹路费"]],
    watch:[["董宪勋","派出所警士"],["决定帮忙","联系亲友"]],
    decision:[["韩勇义","护理"],["董宪勋","看守转为援手"]],
    fare:[["韩勇义","筹措费用"],["钱的用途","雇车等开销"]],
    carry:[["董宪勋和亲友","准备轿子"],["赵一曼","腿伤还没好"]],
    leave:[["6月28日夜","离开医院"],["下一程","汽车换轿"]],
    crossing:[["阿什河以东","亲友接应"],["魏玉恒","用马车送行"]],
    intercept:[["李家屯附近","被日伪警察截住"],["随后","被押回哈尔滨"]],
    dong:[["董宪勋","被押回"],["结局","受刑后死在狱中"]],
    han:[["韩勇义","被判刑"],["结局","后来病逝"]],
    letter:[["写信人","赵一曼"],["收信人","儿子陈掖贤"]],
    archive:[["8月2日","赵一曼在珠河遇害"],["信的内容","留在日文档案"]],
    collection:[["哈尔滨","陈掖贤抄信"],["北京","抄本由家书博物馆收藏"]],
    memories:[["哈尔滨","纪念馆"],["北京","藏抄本"],["宜宾","故乡"]],
  };
  const transmission={
    japanese:["日文档案"],
    translation:["日文档案","中文回译"],
    copy:["日文档案","中文回译","儿子抄本"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const text=(target,x,y,value,style)=>words(target,x,y,value,"tour-zhao-yiman-"+style);
    const paper=(target,x,y,width,height)=>svg(target,"rect",{x,y,width,height,rx:4,class:"tour-zhao-yiman-paper"});
    const reveal=(node,delay=0)=>move(node,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:430,delay,easing:"ease-out"});
    text(layer,17,55,title,"title");
    if (state==="portrait") {
      const photo=svg(layer,"g",{"data-zhao-photo":"family"});
      paper(photo,17,64,111,74);
      svg(photo,"image",{x:20,y:66,width:105,height:70,href:"assets/tour/sources/zhao-yiman-ning-er.webp"});
      text(layer,143,85,"赵一曼和儿子陈掖贤","label");
      text(layer,143,104,"约1930年 · 东北烈士纪念馆提供","detail");
      text(layer,143,125,"可以打开放大看","detail");
      reveal(photo);
      return;
    }
    if (state in transmission) {
      transmission[state].forEach((label,index)=>{
        const x=17+104*index;
        const item=svg(layer,"g",{"data-zhao-document":label});
        paper(item,x,65,94,42);
        path(item,"M"+(x+9)+" 78h12v16h-12zm3 4h6m-6 4h6m-6 4h6","tour-zhao-yiman-line");
        text(item,x+27,90,label,"label");
        reveal(item,index*145);
      });
      text(layer,17,123,detail,"detail");
      return;
    }
    const values=rows[state];
    const width=values.length===3?98:148;
    values.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const item=svg(layer,"g",{"data-zhao-card":label});
      paper(item,x,65,width,44);
      text(item,x+8,83,label,"label");
      text(item,x+8,100,description,"detail");
      reveal(item,index*145);
    });
    text(layer,17,123,detail,"detail");
  }

  window.tourZhaoYimanStage={cards,draw};
})();
