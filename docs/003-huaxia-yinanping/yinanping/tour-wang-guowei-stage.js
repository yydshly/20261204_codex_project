(() => {
  "use strict";
  const cards={
    centres:["archive","1927年春夏 · 三处政权中心","北京、武汉与南京同时并立","各处以城市定位，底图不代表控制范围。"],
    teacher:["archive","1925年 · 清华学校国学研究院","吴宓筹办，王国维受聘任导师","课堂涉及上古史、金石学和古文字。"],
    library:["archive","清华西院 · 书房与家在一起","学生到西院向老师请教","西院旧址按院落一带定位。"],
    bone:["archive","河南安阳 · 晚商留下的材料","甲骨卜辞来自龟甲和兽骨","本幕用现代字呈现释读结果。"],
    oracleName:["compare","第一步 · 认读甲骨","罗振玉从卜辞中读出王亥","卡片使用今字。"],
    compare:["compare","第二步 · 并排看记载","《山海经》和《史记》写法不同","两书中的相关人名与卜辞并读。"],
    result:["compare","第三步 · 对照名字和世系","王国维判断几种记载指向同一人","辨清世系，也能订正个别传抄的字。"],
    work:["archive","1917年论著 · 后来入清华课堂","从商代卜辞读到《古史新证》","课里用出土材料与传世文献对读。"],
    student:["archive","学生回忆 · 姜亮夫","毕业教书、研究以后，才更懂当年的课","清华校史馆保存了这条回忆。"],
    graduation:["archive","1927年6月1日 · 清华园","王国维参加研究院毕业典礼","毕业档案见清华大学艺术博物馆。"],
    evening:["archive","毕业当晚 · 清华西院18号","戴家祥、谢国桢到老师家问学","据学生回忆及女儿王东明口述。"],
    papers:["archive","王东明口述 · 西院当晚","送走学生后，他还在评阅试卷","这件事由女儿回忆留下。"],
    letter:["paper","1927年 · 家书影像","留给三儿子王贞明的信","落款五月初二，次日去世。"],
    familyWish:["archive","按家书所写 · 家人的住处","回不了南方，可以暂住北京城里","这是信里的安排，实际生活由家人再料理。"],
    books:["archive","按家书所写 · 藏书的处理","托给陈寅恪与吴宓","家人所录文字称“陈、吴二先生”。"],
    unsettled:["archive","史料边界 · 关于去世的缘由","家书提到世变，原因仍有异说","不同解释来自后人，家书未作详细说明。"],
    schoolMeals:["memory","王东明口述 · 西院日常","学校厨房给一家人送饭","家人刚失去父亲，顾不上开伙。"],
    meals:["memory","王东明口述 · 钱妈和成府小店","钱妈料理家事，店里照约送菜","西院这一家后来重新开伙。"],
    edition:["archive","学生赵万里 · 整理老师的文字","编年谱，也搜集、校订遗著","著作出版的时间与遗书落款分开。"],
    printed:["archive","1940年 · 商务印书馆","《海宁王静安先生遗书》出版","赵万里等人参加搜集和编校。"],
    monument:["memory","1929年 · 清华园","师生筹款立碑，陈寅恪为之撰文","梁思成设计，林志钧书丹。"],
    inscription:["paper","清华园 · 纪念碑碑面","马衡篆书碑额，李桂藻刻石","碑铭留在这座校园。"],
  };
  const rows={
    centres:[["北京","北洋政府"],["武汉","武汉国民政府"],["南京","南京国民政府"]],
    teacher:[["吴宓","负责筹办"],["王国维","来清华任导师"]],
    library:[["西院","家人与书房"],["来访","学生请教古书"]],
    bone:[["甲骨","占卜刻辞"],["殷墟","重要出土地"]],
    work:[["1917年","发表商史考证"],["其后清华","讲《古史新证》"]],
    student:[["在校","听课、看材料"],["毕业后","任教和研究"]],
    graduation:[["6月1日","研究院毕业典礼"],["当晚","学生去西院求教"]],
    evening:[["戴家祥","到西院问学"],["谢国桢","留下来访回忆"]],
    papers:[["送走学生","回到屋里"],["试卷","继续评阅"]],
    familyWish:[["南归","一时不能成行"],["留京","可暂住城里"]],
    books:[["陈寅恪","国学研究院导师"],["吴宓","参与筹办研究院"]],
    unsettled:[["家书写明","住处与书籍托付"],["仍有异说","去世的缘由"]],
    schoolMeals:[["学校厨房","送饭给家人"],["家人","暂时停炊"]],
    meals:[["钱妈","接过家务"],["成府小店","送预约的菜"]],
    edition:[["年谱","梳理生平和著述"],["书稿","搜集、校订"]],
    printed:[["编校","赵万里等人"],["出版","商务印书馆"]],
    monument:[["陈寅恪","撰写碑文"],["梁思成","勘址与设计"],["林志钧","书写碑文"]],
  };
  const images={
    letter:["wang-guowei-letter.webp","王国维家书影像","清华大学校史馆公布"],
    inscription:["wang-guowei-stele.webp","1929年纪念碑碑面","CHih-See Hsie · CC BY-SA 4.0"],
  };
  const comparison={oracleName:1,compare:3,result:3};
  const evidenceColumns=[["甲骨卜辞","王亥"],["《山海经》","王亥"],["《史记·殷本纪》","振"]];

  function draw({panel,state,title,detail,svg,path,words,move}){
    const content=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style,extra="")=>words(parent,x,y,value,"tour-wang-guowei-"+style+extra);
    const sheet=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-wang-guowei-sheet"});
    const reveal=(item,delay=0)=>move(item,[{opacity:.1,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:460,delay,easing:"ease-out"});
    text(content,17,59,title,"title");
    if(images[state]){
      const [file,label,credit]=images[state];
      const image=svg(content,"g",{"data-wang-image":state});
      sheet(image,16,68,99,84);
      svg(image,"image",{x:21,y:72,width:89,height:76,href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet"});
      text(content,127,88,label,"label");
      text(content,127,110,credit,"detail");
      text(content,127,135,detail,"detail");
      reveal(image);
      return;
    }
    if(Object.hasOwn(comparison,state)){
      const figure=svg(content,"g",{"data-wang-comparison":state});
      evidenceColumns.slice(0,comparison[state]).forEach(([label,name],index)=>{
        const x=17+index*104;
        const entry=svg(figure,"g",{"data-wang-evidence":label});
        sheet(entry,x,70,98,54);
        text(entry,x+7,89,label,"detail");
        text(entry,x+7,113,name,"name",index===2?" tour-wang-guowei-different":"");
        reveal(entry,index*120);
      });
      if(state==="result"){
        const rail=path(figure,"M65 126v6h208v-6M169 126v9","tour-wang-guowei-rail");
        reveal(rail,280);
      }
      text(content,17,151,detail,"detail");
      return;
    }
    const values=rows[state];
    const width=values.length===3?98:148;
    values.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const entry=svg(content,"g",{"data-wang-label":label});
      sheet(entry,x,72,width,53);
      if(state==="centres")svg(entry,"circle",{cx:x+10,cy:88,r:3.4,class:"tour-wang-city-"+index});
      text(entry,x+(state==="centres"?20:8),92,label,"label");
      text(entry,x+8,113,description,"detail");
      reveal(entry,index*120);
    });
    text(content,17,149,detail,"detail");
  }

  window.tourWangGuoweiStage={cards,draw};
})();
