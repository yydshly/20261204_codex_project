(() => {
  "use strict";

  const cards={
    meaning:["paper","闽粤侨乡 · 侨批和银信","家信和汇款，可以一起托送","各地叫法不同。"],
    xie:["paper","广东省档案馆 · G2013-侨批-0191","谢微生给母亲的信","展图说明作「谢徽生」；讲解依馆目。"],
    xieUnknown:["archive","谢家寄母信 · 已知与待考","寄给谁有记载，何时收信不详","不据一页补写回信和航线。"],
    huang:["paper","1937年 · 广东台山","黄氏先寄信到海外","报平安的内容据丈夫的回信转述。"],
    li:["paper","1937年2月20日 · 李心礽回信","哈瓦那寄回台山的原页","原页由江门市文广旅体局刊载。"],
    naming:["paper","回信末尾 · 关于孩子","李心礽提出取名「家宏」","这是父亲写下的取名意见。"],
    silver:["archive","回信交代 · 汇银","五十大元由尧时公转付","图示谁经手，未恢复真实送款路线。"],
    supplies:["archive","回信交代 · 代买","请尧时公代买两样物品","按广东省档案馆资料所载。"],
    liUnknown:["archive","台山 · 读到回信以后","信寄到了，见面的日子没有记下","回信记了父亲的托付。"],
    collect:["memory","侨批如何保存 · 民间","先有家人留存，也有藏家经手","两封信经手者的完整名单未见档案。"],
    preserve:["memory","侨批如何保存 · 档案机构","信纸、信封、凭据分开登记","部分文书制成影像供查阅。"],
    unesco:["memory","2013年 · 档案入选","联合国教科文组织《世界记忆名录》","入选项目为侨批与银信档案。"],
  };
  const groups={
    meaning:[["家书","报平安、问家事"],["汇款","补贴家用"]],
    xieUnknown:[["写信人","旅暹的泉州籍华侨"],["收信人","母亲 · 住址未详"]],
    huang:[["台山 · 黄氏","寄出儿子出生的消息"],["哈瓦那 · 李心礽","在回信里写下喜悦"]],
    naming:[["家中先取","家沪"],["回信提议","家宏"]],
    supplies:[["北鹿茸","一份"],["腊鸭","两个"]],
    liUnknown:[["有记载","黄氏收到了回信"],["无下文","父子何时相见"]],
    collect:[["收件家庭","留下家书"],["民间藏家","保存散落的纸页"]],
    preserve:[["实体","信纸、邮封、汇款凭据"],["影像","扫描后便于查阅"]],
    unesco:[["入选时间","2013年"],["今天寻迹","泉州侨批馆"]],
  };
  const images={
    xie:["qiaopi-xie-1908.webp","竖写 · 右端称呼母亲","档案号 G2013-侨批-0191"],
    li:["qiaopi-li-1937.webp","李心礽回信 · 正文","可在原页查看称呼与汇银"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-qiaopi-"+style);
    const reveal=(node,index=0)=>move(node,[{opacity:.2,transform:"translateY(5px)"},
      {opacity:1,transform:"translateY(0)"}],{duration:560,delay:index*145,easing:"ease-out"});
    const sheet=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-qiaopi-sheet"});
    text(art,17,59,title,"title");

    if(images[state]){
      const [file,first,second]=images[state];
      const item=svg(art,"g",{"data-qiaopi-page":state});
      sheet(item,17,69,114,78);
      svg(item,"image",{x:22,y:72,width:104,height:71,href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet"});
      text(art,141,94,first,"label");
      text(art,141,113,second,"detail");
      text(art,141,135,detail,"detail");
      reveal(item);
      return;
    }

    if(state==="silver"){
      const nodes=[["李心礽","托付"],["尧时公","经手"],["家里","收银"]];
      nodes.forEach(([name,role],index)=>{
        const x=17+index*106;
        const entry=svg(art,"g",{"data-payee":name});
        sheet(entry,x,72,89,49);
        text(entry,x+11,92,name,"label");
        text(entry,x+11,110,role,"detail");
        if(index>0)path(entry,"M"+(x-15)+" 96h12l-4-3m4 3-4 3","tour-qiaopi-flow");
        reveal(entry,index);
      });
      text(art,17,147,detail,"detail");
      return;
    }

    groups[state]?.forEach(([label,description],index)=>{
      const x=17+index*153;
      const entry=svg(art,"g",{"data-qiaopi-entry":label});
      sheet(entry,x,72,147,54);
      text(entry,x+9,93,label,"label");
      text(entry,x+9,114,description,"detail");
      reveal(entry,index);
    });
    text(art,17,148,detail,"detail");
  }

  window.tourQiaopiStage={cards,draw};
})();
