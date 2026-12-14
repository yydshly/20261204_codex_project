(() => {
  "use strict";

  const cards={
    invitation:["archive","1894年春夏 · 朝鲜求援","起义、求援和两国出兵","朝鲜高宗的政府向清廷求兵。"],
    palace:["archive","7月23日 · 汉城","日军占领景福宫","王宫在汉城，即今天的首尔。"],
    seaLoss:["archive","7月25日 · 丰岛外海","高升号上的清军士卒落海","海上交战发生在两国正式宣战前。"],
    declaration:["archive","1894年8月1日 · 双方宣战","海战和陆战先已发生","此前先后发生丰岛海战和成欢之战。"],
    march:["archive","据电报与院刊考证 · 奉军入朝","积水、缺粮，沿途有人病亡","病亡的人未逐一署名。"],
    supply:["archive","平壤 · 左宝贵向后方去电","陆续请求添兵、添枪炮弹药","守军还要从后方筹办军需。"],
    localGrain:["archive","朝鲜地方材料与驻军记录","地方官协调筹粮","曾有沿途居民送来吃的。"],
    requisition:["archive","义州至平壤 · 受征发的村镇","有部队强征牛马并抢掠","清方材料记载有商民逃走。"],
    leave:["archive","日方当时调查 · 平壤居民","城里也有人离开","报告只能提供一方记录，各户去向未详。"],
    city:["archive","平壤地形 · 大同江与北门","旧城北侧是牡丹台一带","城与江的方位示意，未复原城垣边界。"],
    choice:["archive","《清史稿》及后续考证","叶志超提议北退，左宝贵主守","纂修史传还写到派兵拦阻。"],
    northLost:["archive","9月15日 · 城北","牡丹台和玄武门相继失守","同一时段，大同江畔仍在交战。"],
    missing:["archive","《清史稿》· 左宝贵传","部将一度背遗体出城","后来再遇日军，遗体没有带回。"],
    whiteFlag:["archive","9月15日晚 · 平壤","白旗升起，清军入夜撤走","日军次日入城，两事时间分开。"],
    casualties:["archive","沿义州道路北撤","有人死在路上，有人被俘","各方所录伤亡数字有所出入。"],
    print:["archive","清末版画 · 大英图书馆藏","《平壤夜战》","战事版画，撤军与入城时序另见电报。"],
    tomb:["memory","1895年 · 山东地方镇","家乡在祖茔旁修衣冠冢","院刊所引材料称随葬有一只旧靴。"],
    inscription:["memory","衣冠冢华表南面铭 · 节录","冢前的石柱留下刻文","文字依《山东地方志》抄录。"],
    keepers:["memory","衣冠冢旁 · 院刊所记","石玉林父子接着守","他曾随军到朝鲜，后来结庐守墓。"],
  };

  const flows={
    invitation:["东学农民起义","朝鲜政府求援","清、日先后出兵"],
    palace:["仁川上陆","进入汉城","占领朝鲜王宫"],
    seaLoss:["运兵船赴朝","丰岛外海交战","高升号沉没"],
    declaration:["7月25日 丰岛","7月29日 成欢","8月1日 宣战"],
    march:["道路积水","粮食难运","士卒途中病亡"],
    supply:["各部抵达","电报请求","向后方筹办"],
    localGrain:["地方官筹粮","居民送食物"],
    requisition:["牛马被征","有部队抢掠","商民离开"],
    leave:["军队入城","居民避走"],
    choice:["叶志超主退","左宝贵主守"],
    northLost:["牡丹台失守","玄武门被攻破"],
    missing:["左宝贵中炮","有部将背出","未能收敛"],
    whiteFlag:["15日 傍晚白旗","15日 夜里撤走","16日 清晨入城"],
    casualties:["北撤","有人遇难","有人被俘"],
    tomb:["平壤传来消息","故乡营建","收葬旧物"],
    keepers:["石玉林搭屋","儿子接续看护"],
  };

  function draw({panel,state,title,detail,svg,path,words,move,quote}){
    const body=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,text,tone)=>words(body,x,y,text,"tour-zuo-"+tone);
    const drawIn=(node,index=0)=>move(node,[{opacity:.23,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:505,delay:index*150,easing:"ease-out"});
    if(state==="print"){
      const picture=svg(body,"g");
      svg(picture,"rect",{x:16,y:45,width:308,height:87,rx:4,class:"tour-zuo-card"});
      svg(picture,"image",{x:19,y:46,width:302,height:85,href:"assets/tour/sources/pyongyang-night-print.webp","data-zuo-print":"night"});
      drawIn(picture);
      label(17,152,detail,"note");
      return;
    }
    label(17,60,title,"title");
    if(state==="inscription"){
      svg(body,"rect",{x:17,y:72,width:307,height:44,rx:2,class:"tour-zuo-card"});
      label(170,98,quote||"未能收战骨","inscription");
      label(17,135,detail,"note");
      return;
    }
    if(state==="city"){
      path(body,"M239 70C213 85 252 102 241 126s8 12 27 23","tour-zuo-river");
      path(body,"M55 113l38-41 36 7 24 35Z","tour-zuo-hill");
      path(body,"M102 116l31-25 50 18v33h-79Z","tour-zuo-wall");
      svg(body,"circle",{cx:133,cy:94,r:4,class:"tour-zuo-gate"});
      label(57,81,"北 ↑","note");
      label(109,83,"牡丹台一带","diagram");
      label(135,110,"玄武门","diagram");
      label(143,132,"平壤旧城","diagram");
      label(257,112,"大同江","diagram");
      label(17,153,detail,"note");
      drawIn(body);
      return;
    }
    const labels=flows[state];
    const gap=labels.length===2?23:15;
    const width=labels.length===2?142:93;
    labels.forEach((text,index)=>{
      const x=16+index*(width+gap);
      const step=svg(body,"g");
      svg(step,"rect",{x,y:72,width,height:38,rx:3,class:index===labels.length-1?"tour-zuo-active":"tour-zuo-card"});
      words(step,x+width/2,96,text,"tour-zuo-diagram");
      if(index+1<labels.length){
        const tip=x+width+gap-3;
        path(body,"M"+(x+width+2)+" 91H"+tip+"m0 0-4-3m4 3-4 3","tour-zuo-arrow");
      }
      drawIn(step,index);
    });
    label(17,132,detail,"note");
  }

  window.tourZuoBaoguiStage={cards,draw};
})();
