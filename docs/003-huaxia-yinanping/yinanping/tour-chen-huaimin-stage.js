(() => {
  "use strict";
  // The fifth entry names an editorial illustration. Only the diary and marked letter excerpts are quoted.
  const cards={
    april:["paper","两本日记 · 从十月回望四月","武汉的另一页日记","写于最后一次起飞前夜","calendar"],
    center:["paper","1937年12月 · 南京失守","沿长江往上游看","从南京向西，找到武汉","river"],
    hub:["paper","1938年春 · 日机屡次来袭","武汉成为抗战重心","南北铁路与长江水运交会","river"],
    rivers:["paper","两江分三镇 · 蓝线为今河道","汉口、汉阳、武昌","汉水从西边汇入长江","confluence"],
    cargo:["paper","长江中游 · 南北交通枢纽","江面上有船运货","岸上的铁路连着南北","boat"],
    base:["paper","汉口西北 · 王家墩","从江边望向机场","守卫武汉的飞机从这里升空","airfield"],
    youth:["paper","1916年 · 江苏镇江","陈怀民，原名陈天民","从镇江说起","book"],
    decide:["paper","1932年 · 上海","学生义勇军中的少年","见到空袭中的死伤，想学飞行","airfield"],
    school:["paper","1933年入学 · 杭州笕桥","中央航校","毕业后加入空军第四大队","airfield"],
    return:["paper","1938年4月28日 · 武汉","再出战前，回家看看","两个月前，他曾在空战中负伤","calendar"],
    coin:["memory","家人回忆 · 侄子陈德讲述","儿子临走留下银元","想让母亲买些吃的","silver"],
    fruit:["memory","家人回忆 · 侄子陈德讲述","母亲买了柑橘","留着，等他下次回来吃","orange"],
    notebook:["paper","当夜 · 回到宿舍","临别时没说出口的话","他写进了自己的日记","book"],
    parents:["paper","陈怀民日记 · 大意","如果有一天回不来","父母怎么办？","book"],
    diary:["memory","陈怀民日记 · 节录重排"],
    kin:["paper","同一页日记 · 大意","他也嘱托兄弟姐妹","盼他们继续投身抗日","book"],
    question:["paper","妹妹陈难 · 后来的一封信","收信人是谁？","两个人从来没见过面","mail"],
    raid:["paper","1938年4月29日 · 下午","日机由皖赣交界西来","向湖北武汉方向","west"],
    homes:["paper","汉水两岸 · 空袭之下","汉口、汉阳","江边民房也遭到轰炸","house"],
    allies:["paper","中苏飞行员 · 三地起飞","中国空军与苏联志愿队","汉口、孝感、南昌","airfield"],
    sky:["paper","武汉以东 · 空域示意","武汉与黄冈之间","陈怀民参加了这场空战","east"],
    watch:["paper","地面所见 · 中央社报道","仰望武汉上空","人们看见两机相撞","house"],
    dispatch:["archive","1938年4月30日 · 中央社","撞机的是谁？","当时记者还没查清姓名","press"],
    missing:["archive","次日电讯 · 摘录重排","队员陈怀民迄今未归","","dispatch"],
    record:["memory","后来 · 南京抗日航空烈士纪念馆","馆方讲述陈怀民","飞机受重创后，与日机相撞","book"],
    loss:["memory","1938年4月29日 · 武汉","陈怀民牺牲","没有随战友返航","empty"],
    wait:["memory","陈家 · 那次告别","买给儿子的柑橘","没能等到他","orange"],
    tribute:["memory","1938年6月 · 汉口","为陈怀民举行追悼会","军民前来致祭","flower"],
    sister:["memory","陈家后人回忆 · 妹妹改名","陈天乐改名陈难","为了纪念遇难的哥哥","book"],
    incoming:["paper","据陈家后人讲述 · 一封家书","从日军飞行员遗物中发现","妻子写给丈夫的信","mail"],
    wife:["paper","美惠子的家书 · 据报道概述","写信人叫美惠子","丈夫飞在天上，她在家中担心","mail"],
    two:["paper","一封家书，两个家庭","陈难失去了哥哥","美惠子失去了丈夫","pair"],
    letter:["paper","给美惠子的公开信 · 大意","哥哥为何而战","保卫自己的国家，与对方无私仇","mail"],
    peace:["paper","陈难致美惠子 · 大意","希望她也站出来","制止日本军阀的侵略","mail"],
    refuse:["memory","陈难致美惠子 · 节录重排","我们每一个中国人，","也绝没有一个人会屈服！","lines"],
    paper:["archive","1938年 · 公开发表","《武汉日报》刊信","当年她是否读到，不能断定","press"],
    again:["paper","1987年4月29日 · 陈家人回忆","陈难再次写信","想邀请她来武汉","mail"],
    tokyo:["memory","1987年秋 · 侄子陈德讲述","友人在东京找到了她","此处仅标后来寻人地","mail"],
    thanks:["memory","两位亲属 · 陈家后人回忆","美惠子托人道谢","两个人始终未能见面","pair"],
    kept:["archive","陈家的收藏 · 回到日记","保存下来的那本日记","哥哥陈天和经手捐赠","book"],
    museum:["archive","据《湖北日报》刊载的收藏清单","中国人民革命军事博物馆","收藏了陈怀民的日记","book"],
    street:["memory","今天 · 汉口街头","陈怀民路","飞行员的名字留在了城里","street"],
    autumn:["paper","把时间拨回1938年秋","沿长江继续往西看","下一站在武汉上游","river"],
    boats:["paper","宜昌码头 · 向四川转运","人要进川，机器也要走","船舱怎么安排？","boat"],
    next:["paper","下一篇 · 宜昌大撤退","卢作孚和船员们","把人和机器运进四川","boat"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#263f39",green="#256658",water="#44778c",rust="#924532",tan="#d1bb91",cream="#fff8e8";
    const rect=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,w=1.6,fill="none",params={})=>svg(g,"path",{d,stroke,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round",fill,...params});
    function text(x,y,t,cls="body"){
      words(g,x,y,t,"tour-chen-"+cls);
      return g.lastElementChild;
    }
    const reveal=(el,delay=0,duration=580)=>move(el,[{opacity:0},{opacity:1}],{duration,delay,easing:"ease-out"});
    function trace(d,color,w=2){
      const mark=line(d,color,w,"none",{pathLength:100,"stroke-dasharray":"100"});
      move(mark,[{strokeDashoffset:"100"},{strokeDashoffset:"0"}],{duration:1150,easing:"ease-in-out"});
    }
    function plane(left){
      const stamp=line("M-25 0L-18 -3H-6L6 -18H10L4 -3H16L22 -9H25L22 0L25 9H22L16 3H4L10 18H6L-6 3H-18Z","none",0,left?rust:green);
      stamp.setAttribute("transform","translate(61 81) scale("+(left?1:-1)+" 1)");
      move(stamp,[{translate:(left?22:-22)+"px 0"},{translate:(left?-13:13)+"px 0"}],{duration:1900,easing:"ease-out"});
    }
    const motif=cards[state][4];
    if(state==="diary"||motif==="lines"){
      rect(15,44,310,90,cream,tan);
      line("M26 84H313 M26 122H313",tan,.8);
      text(31,75,title,"quote");
      reveal(text(31,113,detail,"quote"),280);
      trace(state==="diary"?"M31 120H151":"M31 120H234",rust);
      return;
    }
    if(motif==="dispatch"){
      rect(16,47,308,82,cream,tan);
      text(30,72,"1938 · 04 · 30    /    中央社讯","small");
      text(30,107,title,"quote");trace("M130 115H210",rust,2.5);
      return;
    }
    line("M110 50V125",tan,.9);
    switch(motif){
      case "calendar":
        rect(25,57,69,62,cream,tan);rect(25,55,69,13,rust);
        line("M40 50v10 M79 50v10",ink,3);
        text(32,100,state==="april"?"4 月":"4.28","quote");break;
      case "river": case "confluence":
        line("M19 117Q45 112 49 89T96 56",water,6);
        if(motif==="confluence"){
          trace("M18 79Q26 71 36 82L50 86",water,3);
          [[42,64],[29,97],[78,96]].forEach(([x,y])=>dot(x,y,4,green));
        }else{
          dot(28,115,5,rust);dot(93,57,5,ink);trace("M88 44Q38 47 19 92L18 82M19 92L29 90",green);
        }
        break;
      case "airfield":case "empty":case "west":case "east":
        if(motif==="airfield"||motif==="empty"){
          line("M18 116H98 M26 114V99L55 90L83 99V114 M32 114V103H76V114 M54 104V114",water,1.6);
          if(motif!=="empty")reveal(line("M31 75L51 66L53 53L59 50L61 63L78 57L85 60L63 70L57 85L53 86L52 73L33 79Z",green,1,green));
        }else{
          const west=motif==="west";
          line("M20 81H99",tan,1,"none",{"stroke-dasharray":"3 4"});plane(west);
          text(26,123,west?"向西来袭":"东面空域","small");
        }
        break;
      case "house":
        line("M17 114H99M25 113V86H58V113M18 86L40 68L62 86ZM61 114V96H92V113M55 96L76 80L98 96ZM35 112V98H45V112",green,2);
        line("M23 123Q34 119 50 123T90 123",water);break;
      case "silver":
        dot(58,87,30,"#bdc2bc");dot(58,87,26,"#f1edda");dot(58,87,21,"#cccfc3");
        text(36,92,"一元","silver");break;
      case "orange":
        line("M21 106L30 118H85L97 106Z",ink,1.5,tan);
        [[57,77],[42,93],[72,93]].forEach(([x,y],i)=>{
          const fruit=dot(x,y,14,"#c37735");line("M"+x+" "+(y-14)+"q-12 -10 -16 -2q6 4 16 2",green,1,green);
          if(state==="fruit")reveal(fruit,i*180);
        });break;
      case "flower":
        line("M37 121L72 65M48 101Q46 81 35 81Q32 98 48 101M44 110Q79 104 77 91Q60 90 44 110",green,2,green);
        for(let i=0;i<8;i++)dot(70+Math.cos(i*.785)*11,69+Math.sin(i*.785)*11,7,tan);
        dot(70,69,8,cream);break;
      case "mail":case "pair":
        for(const [x,y] of motif==="pair"?[[16,56],[36,82]]:[[22,64]]){
          rect(x,y,62,41,cream,green);
          line("M"+x+" "+(y+40)+"l26 -21m10 0l26 21",tan);
          trace("M"+x+" "+(y+1)+"l31 22l31 -22",rust);
        }
        break;
      case "press":
        rect(27,49,60,75,cream,tan);rect(34,57,45,6,ink);
        line("M34 67H80M56 71V114",tan);rect(35,73,16,16,water);
        for(let i=0;i<7;i++)line("M62 "+(74+6*i)+"h16"+(i>3?"m-43 0h16":""),ink,1);
        trace("M33 118H80",rust);break;
      case "street":
        rect(22,68,76,30,green);line("M58 98V127",ink,3);text(31,88,"陈怀民路","sign");break;
      case "boat":
        line("M19 93H97L80 106H30ZM31 92V76H72V92M45 76V63H55V76M57 75V68H66V75",ink,2,green);
        line("M37 83h29",cream,3);trace("M16 114q9 -5 19 0t19 0t19 0t19 0",water);break;
      default:
        line("M22 59Q39 54 58 64Q79 54 95 59V114Q73 109 58 119Q39 109 22 114ZM58 64V118",green,1.6,cream);
        for(let i=0;i<4;i++)line("M29 "+(70+i*10)+"l22 3m15 0l21 -3",tan);
        trace("M66 95L85 92",rust);
    }
    text(121,76,title,"title");
    reveal(text(121,104,detail),100);
  }
  window.tourChenHuaiminStage={cards,draw};
})();
