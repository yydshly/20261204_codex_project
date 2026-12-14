(() => {
  "use strict";

  const cards={
    family:["archive","堂邑县武庄 · 人物按身份示意","他在家里排行第七","幼年随母亲乞食"],
    tuition:["archive","《聊城地区教育志》· 武训传","武七想入塾","家里无力送他读书"],
    account:["archive","地方教育志所记的欠工钱经历","工钱 · 账本","武七不识字，难以查账"],
    aim:["archive","《清史稿》· 武训传","攒钱办一处义学","让家境贫寒的孩子也能读书"],
    work:["archive","武七怎样攒钱","短工 · 募钱 · 夜织","地方志与传记均记其劳作筹资"],
    savings:["archive","积蓄逐年换成田地","托人代存，积钱买田","只示意筹资方式"],
    rent:["archive","义塾每年的经费","学田怎么养学塾","把田租接到教师和塾务开销"],
    land:["archive","柳林东门外 · 修学屋","郭芬、穆云捐宅地","武七和邻近乡亲出建屋钱"],
    built:["archive","1888年春 · 柳林","崇贤义塾建成","校舍布局示意"],
    managers:["archive","崇贤义塾的学校管理","杨树坊、娄峻岭主持塾务","请塾师，管日常开销"],
    topUp:["archive","常年经费 · 据《聊城地区教育志》","租金不够，武七再筹","继续从募得的钱里补上"],
    introClass:["archive","1888年 · 崇贤义塾","蒙班 30多人","多是柳林和附近村庄的贫家孩子"],
    advancedClass:["archive","1888年 · 崇贤义塾","经班 20多人","读经书，有外课生"],
    homework:["archive","崇贤义塾 · 经班外课","在家习作，交老师批阅","地方志记按月出题"],
    free:["archive","柳林 · 两班均免费","蒙班学识字，经班读经书","各班人数为地方志约数"],
    openingDay:["archive","《清史稿》所记开塾当天","先拜塾师，再拜学生","武七在门外等众人散席"],
    wordsAtDoor:["archive","开塾时语 · 《清史稿》武训传"],
    liaozheng:["archive","旧馆陶县 · 千佛寺住持","了证先筹款置田","建义塾的费用还差一截"],
    joint:["archive","杨二庄 · 育英堂","了证与武训合办","武训用积蓄相助"],
    yangDate:["archive","杨二庄义塾 · 建学年份两种记载","1889年 / 1890年","《聊城地区志》 / 《中国档案报》"],
    yangClass:["archive","杨二庄 · 育英堂","蒙学免费入读","附近贫寒家里也送孩子来"],
    linqingClass:["archive","1896年 · 临清御史巷","起初一个班，约三四十人","据《聊城地区教育志》"],
    primer:["archive","御史巷义塾 · 蒙学课","读《百家姓》《三字经》","每个孩子也要练习写字"],
    lastReading:["archive","1896年 · 《清史稿》所记","病中听见学生诵读","武训在临清义塾病逝"],
    three:["memory","义塾留下的办学地点","慈善捐资、学田和塾务接力","柳林、杨二庄、御史巷后来继续办学"],
    memorial:["memory","今天 · 山东冠县柳林","武训纪念馆","第一所义塾旧址一带"],
  };

  const flows={
    tuition:["村里孩子","私塾学费","入学"],
    work:["给人做工","讨饭募钱","夜里纺织"],
    savings:["积蓄","代存生息","买田"],
    rent:["学田","收租","请塾师"],
    land:["乡民捐地","大家出资","建学屋"],
    managers:["杨树坊等","主持塾务","聘请塾师"],
    topUp:["学田地租","不足时","募钱补上"],
    homework:["塾师出题","在家习作","回塾送批"],
    openingDay:["拜老师","拜学生","门外候席"],
    liaozheng:["了证积款","置办田地","筹建义塾"],
    joint:["了证设学","武训资助","育英堂"],
    three:["柳林","杨二庄","御史巷"],
  };

  function draw({panel,state,title,detail,text,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(diagram,d,"tour-ql-"+style);
    const label=(x,y,value,style="label")=>words(diagram,x,y,value,"tour-ql-"+style);
    const box=(x,y,w,h,style="paper")=>svg(diagram,"rect",{x,y,width:w,height:h,rx:4,class:"tour-ql-"+style});
    const reveal=(node,index=0)=>move(node,[{opacity:.25,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:440,delay:index*165,easing:"ease-out"});
    const book=(x,title,index)=>{
      const cover=box(x,79,90,33,index?"paper":"warm");
      line("M"+(x+10)+" 82v27");
      label(x+50,100,title);
      reveal(cover,index);
    };

    if(state==="wordsAtDoor"){
      label(170,96,"「"+text+"」","quote");
      label(17,136,"据传记所录开塾时语","small");
      return;
    }

    label(17,62,title,"title");
    if(flows[state]){
      flows[state].forEach((value,index)=>{
        const x=17+index*106;
        reveal(box(x,78,92,32,index===2?"warm":"paper"),index);
        label(x+46,99,value);
        if(index<2)line("M"+(x+94)+" 94h9l-4-3m4 3-4 3","arrow");
      });
    }else if(["introClass","advancedClass","free","linqingClass","yangClass"].includes(state)){
      const entries=state==="linqingClass"?["一个蒙班","约30—40人"]:state==="yangClass"?["蒙学","免费"]:
        ["蒙班 · 30余人","经班 · 20余人"];
      entries.forEach((value,index)=>{
        const x=17+158*index;
        const selected=state==="introClass"?index===0:state==="advancedClass"?index===1:true;
        reveal(box(x,78,145,32,selected?"warm":"paper"),index);
        label(x+72,99,value);
      });
    }else if(state==="built"){
      ["书房","学生斋舍","饭堂","塾师住室"].forEach((name,index)=>{
        const x=16+78*index;
        reveal(box(x,78,72,32,index===0?"warm":"paper"),index);
        label(x+36,98,name,"small-heading");
      });
    }else if(state==="primer"){
      book(17,"百家姓",0);
      book(123,"三字经",1);
      book(229,"习字",2);
    }else if(state==="account"){
      reveal(box(20,75,106,40,"paper"));
      line("M34 85h77 M34 94h77 M34 103h77");
      line("M141 96h43l-5-4m5 4-5 4","arrow");
      label(237,100,"工钱难以查清");
    }else if(state==="yangDate"){
      reveal(box(17,78,145,32,"paper"));
      reveal(box(175,78,145,32,"paper"),1);
      label(89,99,"地方志记1889");
      label(247,99,"档案报道称1890");
    }else{
      line("M17 94H321");
    }
    label(17,138,detail,"small");
  }

  window.tourWuXunStage={cards,draw};
})();
