(() => {
  "use strict";

  const cards={
    escort:["archive","9月16日 · 鸭绿江口","两种船，两件事","运输船把人和物送岸，军舰负责护送。"],
    meeting:["archive","9月17日 · 中午前后","北洋由江口迎敌，日舰从外海来","只示两队方位，图标数量不代表实数。"],
    photo:["archive","纽卡斯尔图书馆 · 舰船档案","致远舰旧影","馆藏编号 062637，旧影可以放大。"],
    flagDown:["archive","《清史稿》· 旗舰受创","定远的帅旗倒了","画面显示旗帜变化，舰只位置为示意。"],
    flagUp:["archive","《清史稿》· 致远升旗","邓世昌令升起致远本舰旗","借旗让旁边各舰看见致远。"],
    hit:["archive","战斗中 · 致远","致远舰体受了重创","各方所记最后的航向与沉因有分歧。"],
    sinking:["archive","9月17日 · 大东沟外海","致远倾斜，随后沉没","只示舰沉经过，不演直接沉因。"],
    accountQing:["archive","清方后出史传 · 《清史稿》","此传写“欲猛触吉野”","书中另称中鱼雷，都是这份材料的记载。"],
    accountWitness:["archive","镇远舰亲历者 · 马吉芬","写到致远趋向日舰并倾沉","他称事情看不清，推测曾被重炮弹击中。"],
    accountStudy:["archive","航迹研究 · 陈悦","有研究认为面对松岛所在的本队","这是据航向推演得出的看法。"],
    openQuestion:["archive","要分开的两个问题","冲向谁有分歧，直接沉因待考","各方都记到致远沉没，吉野未被撞沉。"],
    death:["archive","《清史稿》· 落水以后","邓世昌没能回来","传记记他没有登上救援船。"],
    crew:["archive","殉难名录 · 记下舰上的岗位","陈金揆、刘应霖与其他舰员","除了管带，遇难者还有驾驶、炮手与水手。"],
    rescue:["archive","据镇远舰军官马吉芬所记","几名舰员抓住救生圈","有人被民船救起。"],
    counts:["archive","两份材料 · 同一艘舰","获救人数的记载有出入","早期史传所称全舰无人获救，有其他材料可对读。"],
    honour:["memory","战后 · 故乡赐祭","谥号壮节，官兵依例议恤","广州举行赐祭，当时报纸有记。"],
    survey:["archive","2013年 · 丹东近海","沉船最初暂称“丹东一号”","受损船体仍能辨出部分舱室和窗。"],
    plate:["archive","2015年 · 出水铭文瓷片","盘上的字拼成了“致远”","线描只示铭文位置，图形为示意。"],
    identified:["archive","2015年 · 沉舰辨认","实物与档案合在一起看","确认“丹东一号”就是致远舰。"],
    telescope:["memory","2016年 · 陈金揆的单筒望远镜","镜片刻字指向舰上大副","线描示意，刻字按公布材料释读。"],
    display:["memory","出水遗物 · 博物馆展览","餐盘留下舰名，望远镜留下人名","宁波中国港口博物馆等曾展出相关文物。"],
    limits:["archive","考古可以回答的问题","一枚鱼雷引信不能确定沉因","认出舰和舰员，需要与最后海战的细节分开。"],
  };

  const steps={
    escort:["大连湾会合","抵大东沟外海","陆军上岸"],
    accountQing:["史传写吉野","又写中鱼雷"],
    accountWitness:["舰体严重倾斜","重炮弹为推测"],
    accountStudy:["研究对照航迹","提出松岛本队"],
    openQuestion:["最后目标存疑","直接沉因待考"],
    death:["致远沉没","邓世昌遇难"],
    crew:["陈金揆 · 大副","刘应霖 · 管轮","驾驶、炮手、水手"],
    rescue:["攀在救生圈上","漂向岸边","民船救起"],
    counts:["马吉芬记七人","馆方资料称六人"],
    honour:["清廷赐谥","官兵议恤","广州赐祭"],
    survey:["2013 · 暂名","辨舱室与舷窗","清理碎瓷"],
    identified:["带舰名瓷盘","船体与档案","定名致远"],
    display:["出水物保护","馆藏与特展"],
    limits:["确认舰与人","沉因仍待考"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const body=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,tone)=>words(body,x,y,value,"tour-deng-"+tone);
    const appear=(node,index=0)=>move(node,[{opacity:.18,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:520,delay:index*175,easing:"ease-out"});

    function ship(parent,x,y,tonal,name,options={}){
      const berth=svg(parent,"g",{transform:"translate("+x+" "+y+")","data-deng-ship":name});
      const hull=svg(berth,"g",{class:"tour-deng-hull","data-side":tonal});
      const shape=name==="致远" ? "M-21 2h43l-8 6h-29zm5 0v-4h27v4m-16-4v-9h6v9" :
        "M-20 2h39l-7 7h-26zm5-1v-5h27v5m-18-5v-7h5v7m5 0v-8h5v8";
      path(hull,shape,"tour-deng-ship-shape");
      if(name==="致远")path(hull,"M-12-3v-13m21 14v-15","tour-deng-masts");
      path(hull,"M-20 12q6-2 12 0t12 0t12 0","tour-deng-wave");
      if(options.flag){
        path(hull,"M-11-4v-17m0 0 11 3-11 4","tour-deng-flag");
      }else if(options.dropped){
        path(hull,"M-9-4l6-2 7 1","tour-deng-dropped-flag");
      }
      return hull;
    }

    if(state==="photo"){
      svg(body,"rect",{x:17,y:45,width:305,height:89,rx:3,class:"tour-deng-card"});
      const photo=svg(body,"image",{x:19,y:47,width:301,height:85,href:"assets/tour/sources/zhiyuan-newcastle.webp","data-deng-image":"zhiyuan"});
      appear(photo);
      label(17,152,detail,"note");
      return;
    }

    label(17,61,title,"title");
    if(state==="meeting"){
      const qing=svg(body,"g"), japan=svg(body,"g");
      label(55,83,"北洋舰队","note");
      label(223,83,"日本联合舰队","note");
      [40,89,138].forEach((x,index)=>ship(qing,x,112,"qing",["北洋两翼","定远一带","北洋另一侧"][index]));
      [209,255,300].forEach((x,index)=>ship(japan,x,112,"japan",["日方舰群","日方舰群","日方舰群"][index]));
      path(body,"M146 89h22m-4-3 4 3-4 3m35 0h-22m4-3-4 3 4 3","tour-deng-arrow");
      move(qing,[{opacity:0,transform:"translateX(-14px)"},{opacity:1,transform:"translateX(0)"}],{duration:850,easing:"ease-out"});
      move(japan,[{opacity:0,transform:"translateX(16px)"},{opacity:1,transform:"translateX(0)"}],{duration:980,easing:"ease-out"});
      label(17,151,detail,"note");
      return;
    }
    if(state==="flagDown"||state==="flagUp"||state==="hit"){
      ship(body,83,99,"qing","定远",{dropped:true});
      const shipZhiyuan=ship(body,247,99,"qing","致远",{flag:state==="flagUp"});
      label(83,124,"定远","maneuver");
      label(247,124,"致远","maneuver");
      label(17,140,detail,"note");
      if(state==="flagUp")appear(shipZhiyuan,1);
      if(state==="hit")path(body,"M235 86q4-9 11-7-7-5 0-10m9 17q7-8 2-13","tour-deng-smoke");
      return;
    }
    if(state==="sinking"){
      const vessel=ship(body,167,103,"qing","致远");
      const water=path(body,"M86 115q22-5 43 0t43 0t43 0t43 0","tour-deng-surface");
      move(vessel,[{opacity:1,transform:"rotate(0)"},{opacity:.81,transform:"translateY(4px) rotate(11deg)",offset:.44},
        {opacity:0,transform:"translateY(20px) rotate(14deg)"}],{duration:1700,easing:"ease-in",fill:"forwards"});
      appear(water,1);
      label(17,151,detail,"note");
      return;
    }
    if(state==="plate"){
      const plate=svg(body,"g");
      svg(plate,"ellipse",{cx:92,cy:105,rx:60,ry:29,class:"tour-deng-porcelain"});
      svg(plate,"ellipse",{cx:92,cy:105,rx:44,ry:18,class:"tour-deng-porcelain-inner"});
      path(plate,"M61 80l7 14-8 15 8 16m61-41-13 18 7 12-6 15","tour-deng-seam");
      label(91,110,"致遠","inscription");
      label(178,101,"盘心的舰名","note");
      label(178,122,"与同类餐具比对","note");
      label(17,152,detail,"note");
      appear(plate);
      return;
    }
    if(state==="telescope"){
      const scope=svg(body,"g");
      path(scope,"M25 107h126v-17H25zm10 0v10m110-26v-7m-46 9v13m17-13v13","tour-deng-telescope");
      svg(scope,"circle",{cx:159,cy:98,r:12,class:"tour-deng-lens"});
      label(181,98,"Chin Kin kuai","reading");
      label(182,122,"考古辨认为陈金揆","note");
      label(17,151,detail,"note");
      appear(scope);
      return;
    }
    const items=steps[state];
    const gap=items.length===2?22:14;
    const width=items.length===2?142:93;
    items.forEach((text,index)=>{
      const x=17+index*(width+gap);
      const item=svg(body,"g");
      const comparison=state==="counts";
      svg(item,"rect",{x,y:73,width,height:38,rx:3,class:!comparison&&index===items.length-1?"tour-deng-active":"tour-deng-card"});
      words(item,x+width/2,97,text,"tour-deng-maneuver");
      if(!comparison&&index+1<items.length){
        const tip=x+width+gap-3;
        path(body,"M"+(x+width+2)+" 92H"+tip+"m0 0-4-3m4 3-4 3","tour-deng-arrow");
      }
      appear(item,index);
    });
    label(17,134,detail,"note");
  }

  window.tourDengShichangStage={cards,draw};
})();
