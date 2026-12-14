(() => {
  "use strict";

  const cards={
    threeGardens:["archive","北京西北郊 · 清代园居","圆明园三园","圆明园、长春园、绮春园"],
    oldGarden:["archive","1744年图册 · 第一景《正大光明》","唐岱、沈源绘","法国国家图书馆藏"],
    previous:["archive","先看上一次大沽战事","1858年签约，1859年再战","大沽口守军击退英法舰队"],
    eastLine:["archive","京师东面 · 通州一带","张家湾、八里桥防线失守","9月18日、9月21日两次交战"],
    bridgePhoto:["archive","八里桥 · 1860年战后照片","比托摄永通桥","Felice Beato 摄 · 盖蒂博物馆藏"],
    rehe:["archive","1860年 · 避暑山庄","咸丰一行到了热河","翌年咸丰病逝于热河"],
    gates:["archive","1860年10月6日 · 宫门片区","法军闯入圆明园","园门次序示意"],
    renStone:["archive","1860年 · 任亮墓碑所记","出入贤良门内，接仗殉难","次年技勇三学立碑"],
    loot:["archive","1860年10月6日起 · 圆明园","英法联军进园劫掠","后来的大规模焚烧另有日期"],
    objects:["archive","清内务府奏报与随军记录","书画、瓷器与陈设","器物被抢走或在劫掠中毁坏"],
    andal:["archive","1860年10月13日 · 北京内城北门","联军接管安定门","圆明园在旧城西北郊"],
    captives:["archive","焚园前 · 被清军拘押的人员","有人获释，有人死亡","额尔金以此作为下令焚园的理由"],
    fire:["archive","1860年10月18—19日 · 圆明园","英军奉令大规模焚烧","正大光明殿等建筑毁于火"],
    treaty:["archive","1860年10月下旬 · 北京","清廷与英、法分别签约","恭亲王奕訢代表清廷"],
    album:["archive","被带离圆明园的《四十景图》","《正大光明》","原册后入法国国家图书馆"],
    autumn:["archive","《喜溢秋庭图》· 故宫博物院藏","道光帝与家人赏秋","画轴在昌平沙河一带寻获"],
    register:["archive","《喜溢秋庭图》的归藏记录","1863年已见宫廷登记","景山寿皇殿 → 紫禁城"],
    xiChun:["archive","2018年返园 · 石匾","熙春洞","乾隆题写 · 原在长春园泽兰堂一带"],
    chengSong:["archive","2018年返园 · 诗刻石","称松岩","嘉庆题写 · 原在如园"],
    donation:["archive","2018年4月 · 翠园捐赠","两件石刻由园方接回","其早期离园经过未详"],
    keeper:["archive","1871年 · 王闿运访园笔记","董监带路，看旧殿和福海","战后仍有守园的人住在园边"],
    oral:["memory","1980年代初 · 海淀地方采录","崔墨卿访问当地老人","口述记录整理成书"],
    ruinsWords:["memory","崔墨卿回忆采录开始时的园子"],
  };
  const photos={
    oldGarden:"yuanming-zhengda.webp",
    bridgePhoto:"yuanming-baliqiao.webp",
    album:"yuanming-zhengda.webp",
    autumn:"yuanming-autumn.webp",
  };
  const diagrams={
    threeGardens:["圆明园","长春园","绮春园"],
    previous:["1858 大沽","签《天津条约》","1859 大沽再战"],
    eastLine:["9月18日 张家湾","9月21日 八里桥"],
    gates:["大宫门","出入贤良门","正大光明殿"],
    loot:["宫门","殿内","物件被带走"],
    objects:["书画","瓷器","陈设"],
    andal:["10月6日 园内","10月13日 城门"],
    captives:["清军拘押","部分获释","有人员死亡"],
    treaty:["奕訢","中英《北京条约》","中法《北京条约》"],
    register:["昌平沙河","景山寿皇殿","紫禁城"],
    donation:["北京东城翠园","圆明园"],
    keeper:["董监指路","辨认殿址","沿福海访旧"],
    oral:["访问老人","记录讲述","整理成书"],
  };

  function draw({panel,state,title,detail,text,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(diagram,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(diagram,x,y,value,"tour-ql-"+style);
    const box=(x,y,w,h,style="paper")=>svg(diagram,"rect",{x,y,width:w,height:h,rx:4,class:"tour-ql-"+style});
    const reveal=(node,index=0)=>move(node,[{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:560,delay:index*170,easing:"ease-out"});

    if(Object.hasOwn(photos,state)){
      const image=svg(diagram,"image",{x:14,y:42,width:312,height:127,
        href:"assets/tour/sources/"+photos[state]});
      reveal(image);
      label(17,185,detail,"small");
      return;
    }
    if(state==="ruinsWords"){
      label(170,94,"「"+text+"」","quote");
      label(17,138,"海淀地方采录者的回忆","small");
      return;
    }

    label(17,61,title,"title");
    if(state==="fire"){
      const first=box(17,77,144,34,"warm");
      const second=box(174,77,148,34,"warm");
      line("M163 94h8","arrow");
      label(90,99,"10月18日 · 开始焚烧");
      label(248,99,"10月19日 · 继续焚烧");
      reveal(first);
      reveal(second,1);
    }else if(state==="xiChun"||state==="chengSong"){
      const stone=box(110,74,120,42,"sand");
      stone.setAttribute("stroke-dasharray","3 3");
      label(170,101,title,"quote");
      reveal(stone);
    }else if(diagrams[state]){
      const steps=diagrams[state];
      const width=steps.length===2?144:93;
      const gap=steps.length===2?14:13;
      steps.forEach((step,index)=>{
        const x=17+index*(width+gap);
        reveal(box(x,77,width,34,index===steps.length-1?"warm":"paper"),index);
        label(x+width/2,98,step,"small-heading");
        if(index+1<steps.length && !["threeGardens","objects","captives","treaty"].includes(state)){
          line("M"+(x+width+2)+" 94h9l-4-3m4 3-4 3","arrow");
        }
      });
    }else{
      line("M17 93H321");
    }
    label(17,138,detail,"small");
  }

  window.tourYuanmingyuanStage={cards,draw};
})();
