(() => {
  "use strict";

  const cards={
    hue:["archive","1883—1884年 · 越南与法国","顺化签约，战事在越北展开","顺化是阮朝都城，北圻是越南北部的旧称。"],
    evacuation:["archive","1885年2月 · 龙州后方","商民搬走，难民沿江离开","研究引当时记录，各户去向没有一一留下。"],
    recruit:["archive","1885年初 · 冯子材再度领兵","钦州募来的队伍叫萃军","冯子材曾任广西提督，受命再赴边地。"],
    supplies:["archive","奏报所记 · 李秉衡筹粮饷","龙州接济各部的粮与饷","驻兵有旧部也有新调来的队伍。"],
    pay:["archive","《清史稿》· 冯子材传","发饷时，冯子材亲自监看","发现少发军饷，就追究经手人。"],
    passTerrain:["archive","地名辨认 · 关楼与关前隘","关前隘在镇南关关楼北面","两岭夹着山谷。图形仅示地形关系。"],
    coordination:["archive","据清方奏报 · 诸部合在一处","萃军驻守，勤军与友军接应","冯子材、王孝祺、苏元春等分别带队。"],
    assist:["archive","3月24日 · 关前隘再战","史书写到关外游勇和客民助战","书中没有逐个记下他们的姓名。"],
    loss:["archive","3月23—24日 · 关前隘守住","清方另奏请抚恤伤亡士卒","两方记录的伤亡数不能直接合并。"],
    supplyLocals:["archive","清方奏报 · 北宁官员黄廷经","有人运粮，也有人帮忙引路","奏报没有列各村参加者与后来去向。"],
    ceasefire:["archive","1885年春 · 朝廷下令停战","冯子材请战未获准","清军按命令撤回关内。"],
    follow:["archive","清方奏报 · 撤兵之后","有人挽留，也有人随队进关","跟来的居民怎样安顿，记载未详。"],
    request:["archive","龙州 · 越方官绅前来陈请","阮文庭等担心事后遭报复","据两广总督奏报，他们到了龙州请援。"],
    treaty:["archive","1885年6月9日 · 天津新约","清廷不再向越南北部派兵","条约接受法国与越南所订约章。"],
    delimit:["archive","天津新约 · 边界条款","派员踏勘，再立标记","这是条文约定，实际勘界此后进行。"],
    crossings:["archive","天津新约 · 出入与通商","过关凭证与贸易另有条款","从战时退军，转到战后管理边界。"],
    oldMap:["archive","1887年 · 晚清舆图","《广西边关形势略图》","美国国会图书馆藏 · 书影可放大。"],
    nameLetter:["memory","1951年 · 广西档案馆所记读者来信","来信提议改关名","信里提到中越边民长期来往。"],
    names:["memory","广西档案馆 · 关名变化","旧关名和新关名留在档案里","1953年改名睦南关，1965年改名友谊关。"],
  };

  const flows={
    hue:["阮朝都城顺化","法国迫签约","越北交战"],
    evacuation:["谅山一带告警","龙州震动","百姓离开"],
    recruit:["钦州募军","赴广西边地","原有各部接上"],
    supplies:["转运到龙州","筹军粮与饷","接济各部"],
    pay:["发放军饷","主将亲看","短发追问"],
    coordination:["冯子材守隘","王孝祺接应","苏元春等支援"],
    assist:["清军各部","游勇与客民"],
    loss:["3月23日交战","3月24日守住","战后请恤"],
    supplyLocals:["黄廷经组织","乡人运粮","有人引路"],
    ceasefire:["清廷停战","将领请战","各部奉令撤军"],
    follow:["清军撤营","沿路有人挽留","有人跟进关"],
    request:["阮文庭等","到龙州陈请","军队未再出"],
    treaty:["六月在天津","法国在越权利","清廷不再赴北圻"],
    delimit:["选派官员","到边界踏勘","难辨处立标"],
    crossings:["通行凭证","经指定处通商"],
    nameLetter:["写给报社","提议新关名","把来往留住"],
    names:["镇南关","1953 · 睦南关","1965 · 友谊关"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const body=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,style)=>words(body,x,y,value,"tour-zhennan-"+style);
    const reveal=(node,step=0)=>move(node,[{opacity:.24,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:490,delay:step*170,easing:"ease-out"});

    if (state==="oldMap") {
      const paper=svg(body,"g");
      svg(paper,"rect",{x:17,y:43,width:306,height:91,rx:3,class:"tour-zhennan-artframe"});
      svg(paper,"image",{x:25,y:45,width:290,height:86,href:"assets/tour/sources/zhennan-map-1887.webp","data-zhennan-map":"1887"});
      reveal(paper);
      label(17,152,detail,"note");
      return;
    }
    label(17,61,title,"title");
    if (state==="passTerrain") {
      path(body,"M20 114L70 72 111 87 131 123 20 123ZM211 123L239 85 261 74 320 117V123Z","tour-zhennan-hills");
      path(body,"M128 114Q164 128 214 114M144 124l23-13 32 13","tour-zhennan-valley");
      const wall=path(body,"M122 105L163 101 215 104","tour-zhennan-wall");
      reveal(wall,1);
      label(71,111,"西岭","label");
      label(266,110,"东岭","label");
      label(168,95,"长墙示意","label");
      label(17,151,detail,"note");
      return;
    }

    const items=flows[state];
    const gap=items.length===2?25:15;
    const width=items.length===2?139:92;
    items.forEach((text,index)=>{
      const x=17+index*(width+gap);
      const block=svg(body,"g");
      svg(block,"rect",{x,y:75,width,height:40,rx:4,class:"tour-zhennan-"+(index===items.length-1?"active":"tile")});
      words(block,x+width/2,98,text,"tour-zhennan-label");
      reveal(block,index);
      if(index+1<items.length){
        const tip=x+width+gap-3;
        path(body,"M"+(x+width+2)+" 95H"+tip+"m0 0-4-3m4 3-4 3","tour-zhennan-arrow");
      }
    });
    label(17,136,detail,"note");
  }

  window.tourZhennanStage={cards,draw};
})();
