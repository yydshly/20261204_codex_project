(() => {
  "use strict";

  const cards={
    railReports:["archive","1910年秋冬 · 东北铁路沿线","铁路连起边境口岸和城镇","地图连已知城市；未判定唯一首发点。"],
    jurisdictions:["archive","同一城 · 两套管辖","道里和傅家甸分别办理防疫","城市位置示意，未复原附属地界线。"],
    chamber:["archive","1910年11月 · 当地已在办防疫","商会借场地，地方官和医士一道议事","议事地点据当地《远东报》记载。"],
    houseCalls:["archive","傅家甸卫生局 · 地方查验","医士、巡警、书记挨户查验","病人被送往临时病院。"],
    judgment:["archive","医疗意见 · 当时的防疫分歧","伍连德判断流行的是肺鼠疫","医护和同住者都需要保护。"],
    checks:["archive","道里与傅家甸 · 往来受限","原先相通的两处要经过查验","示意街区关系，未定位具体卡口。"],
    carriage:["archive","铁路车辆的另一项用途","有的车厢暂时改作隔离场所","车厢及轨道为示意，不代表某一车站。"],
    station:["archive","旧影 · 1910年冬至1911年春","《哈尔滨傅家甸防疫撮影》","哈尔滨防疫局 · 点击可放大。"],
    families:["archive","隔离中的日常","病家和医护分别遇到什么","具体住址和姓名只在部分材料里留下。"],
    mesny:["archive","1911年1月 · 当时报纸","《大公报》刊出梅医生病故消息","梅耶士为从天津赴东北的法国医生。"],
    coordination:["archive","哈尔滨 · 防疫协调","医官、地方官和执行者需要配合","铁路和街区涉及不同机关。"],
    burial:["archive","1911年1月下旬 · 傅家甸","处置遗体也牵动丧葬习俗","据当时文件和后来的研究。"],
    spring:["archive","1910年秋至1911年春","疫情经过一整个冬天才逐步缓解","时间轴标阶段，未绘制病例曲线。"],
    record:["archive","疫报与死亡统计","资料范围不同，数字不能直接相加","不同辖区、不同时间的口径须分开。"],
    conference:["archive","1911年4月 · 奉天","万国鼠疫研究会与会者合影","1911年原照 · 点击可放大。"],
    report:["archive","1912年 · 会议报告出版","如何调查、如何从异地汇报","原刊可以在 Wellcome Collection 查阅。"],
    museum:["memory","今天 · 哈尔滨道外保障街","东三省防疫事务总处旧址","现在可以到这里看伍连德纪念馆。"],
    school:["memory","哈尔滨 · 医学教育","林家瑞参与推动办学","滨江医学专门学校是哈尔滨医科大学前身。"],
    preserved:["memory","后来 · 档案与出版物","把函电、照片和报告合起来读","资料分别保存于不同机构。"],
  };

  const groups={
    railReports:[["西段 · 中东铁路","满洲里 → 海拉尔 → 哈尔滨"],["南段 · 铁路接续","哈尔滨 → 长春 → 奉天"]],
    jurisdictions:[["道里","俄方管理的铁路附属地"],["傅家甸","中国地方官辖区"]],
    chamber:[["商会","借出场地"],["官员","商量办法"],["医士","一道议事"]],
    houseCalls:[["医士","查验病情"],["巡警","协同检查"],["书记","登记通报"]],
    judgment:[["当时的分歧","灭鼠是不是就够了"],["伍连德的判断","人与人之间也能传播"]],
    families:[["病家","等待、照料、出门受限"],["医护","照料病患，也面临染病"]],
    mesny:[["来处","天津 · 北洋医学堂"],["结局","在哈尔滨染病去世"]],
    coordination:[["医官","提出办法"],["地方官","协调管辖"],["执行人员","照料与查验"]],
    burial:[["现实困境","严寒与冻土"],["当时的处置","批准集中火化部分遗体"]],
    record:[["记录","各地疫报、函电和统计"],["读法","先核辖区和统计日期"]],
    report:[["会前","各地区的调查"],["会后","出版报告和讨论"]],
    museum:[["旧址","道外保障街140号"],["今用途","伍连德纪念馆"]],
    school:[["林家瑞","1910年从天津同行"],["后来","在哈尔滨推动医学教育"]],
    preserved:[["黑龙江省档案馆","保存防疫档案"],["馆藏与出版物","保留照片、会议报告"]],
  };

  const photos={
    station:["wu-liande-defense-station.webp","哈尔滨防疫局旧影","原图摄于防疫期间"],
    conference:["wu-liande-mukden-1911.webp","奉天会议合影","与会者留下的影像"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-wu-liande-"+style);
    const shift=(node,x,y,delay=0)=>move(node,[{opacity:.3,transform:`translate(${x}px,${y}px)`},
      {opacity:1,transform:"translate(0,0)"}],{duration:760,delay,easing:"ease-out"});
    const sheet=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-wu-liande-sheet"});
    const ink=(parent,d,style="flow")=>path(parent,d,"tour-wu-liande-"+style);
    text(art,17,59,title,"title");

    if(photos[state]){
      const [file,label,description]=photos[state];
      const item=svg(art,"g",{"data-wu-archive":state});
      sheet(item,17,69,120,82);
      svg(item,"image",{x:22,y:73,width:110,height:74,href:"assets/tour/sources/"+file,preserveAspectRatio:"xMidYMid meet"});
      text(art,149,94,label,"label");
      text(art,149,117,description,"detail");
      text(art,149,139,"放大查看细节","detail");
      shift(item,0,5);
      return;
    }

    if(state==="checks"){
      sheet(art,17,72,130,51);
      sheet(art,175,72,130,51);
      text(art,28,103,"道里","label");
      text(art,242,103,"傅家甸","label");
      ink(art,"M69 99h78m28 0h55","rail");
      const gate=svg(art,"g",{"data-wu-checkpoint":"示意"});
      ink(gate,"M135 85l35 26m-35 0 35-26","gate");
      shift(gate,0,-14);
      text(art,17,148,detail,"detail");
      return;
    }

    if(state==="carriage"){
      ink(art,"M18 122h289","rail");
      const stop=svg(art,"g",{"data-wu-carriage":"隔离用途示意"});
      sheet(stop,84,80,130,28);
      ink(stop,"M95 89h104M99 97h14m10 0h14m10 0h14m10 0h14M100 114h96");
      for(const x of [104,190])svg(stop,"circle",{cx:x,cy:115,r:5,class:"tour-wu-liande-wheel"});
      shift(stop,-63,0);
      text(art,224,103,"暂作隔离","label");
      text(art,17,148,detail,"detail");
      return;
    }

    if(state==="spring"){
      ink(art,"M44 86H270","timeline");
      [["秋季","沿线报告"],["冬季","防疫持续"],["春季","逐步缓解"]].forEach(([label,copy],index)=>{
        const x=44+index*113;
        const entry=svg(art,"g",{"data-wu-season":label});
        svg(entry,"circle",{cx:x,cy:86,r:5,class:"tour-wu-liande-wheel"});
        text(entry,x,109,label,"center");
        text(entry,x,126,copy,"center-note");
        shift(entry,0,6,index*150);
      });
      text(art,17,149,detail,"detail");
      return;
    }

    const rows=groups[state];
    if(!rows)return;
    const width=rows.length===3?97:147;
    rows.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const row=svg(art,"g",{"data-wu-role":label});
      sheet(row,x,72,width,53);
      text(row,x+8,92,label,"label");
      text(row,x+8,113,description,"detail");
      shift(row,0,5,index*135);
    });
    text(art,17,149,detail,"detail");
  }

  window.tourWuLiandeStage={cards,draw};
})();
