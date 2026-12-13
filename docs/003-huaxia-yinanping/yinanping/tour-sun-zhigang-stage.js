(() => {
  const files={
    study:["land","武汉 · 学艺术设计",[["武汉","在武汉科技学院就读"],["艺术设计","孙志刚学的专业"]]],
    work:["land","深圳 · 曾经在这里工作",[["武汉","在这里读书"],["深圳","离校后的工作地"]]],
    company:["paper","2003年2月24日 · 到广州上班",["服装公司","平面设计师"]],
    police:["chain","3月17日晚 · 黄村街派出所",0],
    papers:["paper","当晚出门时的证件情况",["身份证   未随身携带","暂住证   尚未办理"]],
    registry:["paper","派出所登记的情况 · 摘要",["没有有效证件","没有固定住处","没有生活来源"]],
    actual:["paper","孙志刚的实际情况",["有身份证","有住处","有工作"]],
    friend:["paper","朋友赶到派出所",["带来了身份证","提出担保","仍未能领人"]],
    error:["paper","法院后来认定 · 错误收容",["没有作必要核实","有工作、有住处，仍被收容"]],
    "chain-origin":["chain","3月17日 · 从黄村开始转送",0],
    "chain-district":["chain","第一处交接 · 区公安分局待遣所",1],
    "chain-city":["chain","第二处交接 · 市收容遣送中转站",2],
    employer:["paper","公司也到中转站找人",["同事先到，手续没办齐","公司负责人带来工作证明","领人被推到第二天"]],
    "chain-clinic":["chain","3月18日晚 · 转至白云江村",3],
    visit:["paper","3月19日 · 朋友打听到已经转站",["市中转站告知人已转出","朋友仍没能见到孙志刚"]],
    death:["paper","3月20日 · 孙志刚在救治站死亡",["白云江村 · 救治站","最初给出的死因后来被鉴定推翻"]],
    "first-explanation":["compare","家属为什么追问死因",[["救治站起初说","心脏病突发"],["孙六松说","没听说儿子有这个病"]]],
    "family-records":["bundle","家属把手里的材料带到报社",["交接手续","检查记录","死亡证明"]],
    forensic:["paper","4月18日 · 法医尸检鉴定",["中山大学法医鉴定中心","死因指向外伤所致的休克"]],
    phone:["compare","鉴定出炉后，父亲打给记者",[["孙六松","告诉记者鉴定已出"],["王雷","记者 · 接到来电"]]],
    investigation:["bundle","陈峰和王雷核对材料",["交接手续","检查记录","法医鉴定"]],
    interviews:["bundle","记者走访并联系有关部门",["公安","民政","救治站"]],
    newspaper:["news","4月25日 ·《南方都市报》刊发调查",["《被收容者孙志刚之死》","采写 · 陈峰、王雷"]],
    questions:["compare","报道问，一份登记为何对不上",[["登记表","列为所谓“三无”"],["实际情况","有身份证、住处和工作"]]],
    finding:["paper","法院查明 · 伤害发生在救治站",["孙志刚在站内遭殴打","3月20日因伤死亡"]],
    "injury-trial":["verdict","6月9日 · 故意伤害案一审",["12名被告","死刑1人 · 死缓1人","其余为无期或有期徒刑"]],
    "duty-trial":["verdict","6月9日 · 玩忽职守案一审",["6名工作人员","分别判处2年至3年有期徒刑","广州天河、白云两区法院"]],
    appeal:["verdict","6月27日 · 相关上诉审结",["伤害案与失职案分别裁定","驳回上诉","维持原判"]],
    review:["paper","2003年5月 · 递交审查建议",["三位法学博士以公民身份提出","请全国人大常委会审查旧办法"]],
    decree:["paper","6月20日 · 国务院令第381号",["城市生活无着的流浪乞讨人员","救助管理办法"]],
    change:["compare","8月1日 · 收容遣送旧办法废止",[["1982年的办法","收容遣送"],["2003年的办法","符合条件可求助"]]],
    support:["bundle","救助站可按受助人需要提供帮助",["住处","食物","联系亲属"]],
    departure:["paper","新办法第十一条 · 受助人可离站",["救助站不得限制受助人员离站","工作人员不得拘禁或变相拘禁"]],
    memory:["compare","后来，电话里也说起家常",[["孙六松","还会给记者打电话"],["王雷手记","记下后来的往来"]]],
    next:["land","下一篇 · 云南华坪",[["广东广州","这一篇"],["云南华坪","下一篇"]]],
  };

  function draw({panel,state,svg,move}) {
    const [kind,,data]=files[state];
    const ink="#374b44", paper="#f8efdc", sand="#ad9777", slate="#46666d", clay="#824c3b", moss="#cbd8c9", burgundy="#7d463f";
    const root=svg(panel,"g",{class:"tour-sun-case-illustration","aria-hidden":"true"});
    const group=(attrs={})=>svg(root,"g",attrs);
    function box(parent,x,y,width,height,fill=paper,stroke=sand) {
      return svg(parent,"rect",{x,y,width,height,fill,stroke,rx:4});
    }
    function text(parent,x,y,value,size=14,fill=ink,weight=600) {
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":weight,"text-anchor":"middle"}).textContent=value;
    }
    function line(parent,d,stroke=sand,width=1.4,attrs={}) {
      return svg(parent,"path",{d,stroke,fill:"none","stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    }
    function reveal(node,delay=0,y=8) {
      move(node,[{opacity:0,transform:"translateY("+y+"px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:570,delay,easing:"ease-out"});
    }
    function foot(label) {
      text(root,170,152,label,12,slate);
    }
    function docLines(parent,x,y,count) {
      for(let n=0;n<count;n++)line(parent,"M"+x+" "+(y+n*7)+"h"+(n===count-1?25:52),sand,1.1);
    }
    function paired(first,second,arrow=false) {
      if(arrow)line(root,"M158 91h24m-6-5 6 5-6 5",clay,2);
      [first,second].forEach(([title,detail],i)=>{
        const x=84+i*172,entry=group();
        box(entry,x-74,50,148,79,i?"#e3e9db":paper,i?slate:sand);
        text(entry,x,80,title,17,i?slate:clay,700);
        text(entry,x,107,detail,13);
        reveal(entry,i*220);
      });
    }

    if(kind==="chain") {
      const names=[["黄村","派出所"],["区公安","待遣所"],["市民政","中转站"],["白云江村","救治站"]];
      names.forEach(([name,role],i)=>{
        const x=10+i*82,selected=i===data,seen=i<=data;
        if(i>0)line(root,"M"+(x-10)+" 87h8m-3-3 3 3-3 3",seen?clay:sand,1.2);
        const tile=group({"data-sun-transfer-step":i,"data-transfer-current":String(selected)});
        box(tile,x,56,74,66,selected?clay:seen?moss:paper,selected?clay:sand);
        text(tile,x+37,82,name,14,selected?paper:ink);
        text(tile,x+37,104,role,14,selected?paper:ink);
        if(selected)reveal(tile);
      });
      foot("两处中间机构仅列流程 · 地址未定");
    } else if(kind==="compare" || kind==="land") {
      paired(...data,["work","next","change","phone"].includes(state));
      foot(kind==="land"&&state!=="study"?"两地关系示意":"根据对应材料整理");
    } else if(kind==="bundle") {
      data.forEach((item,i)=>{
        const x=24+i*103,h=group({"data-sun-record":i});
        box(h,x,47,86,84,paper,i===2?clay:sand);
        docLines(h,x+17,62,3);
        text(h,x+43,112,item,15,ink);
        reveal(h,i*175,17);
      });
      foot(state==="support"?"国务院令第381号 · 第七条摘要":"材料类别示意 · 详情见出处");
    } else if(kind==="news") {
      const h=group();
      box(h,54,42,232,94,paper,slate);
      text(h,170,60,"南方都市报",13,slate,800);
      line(h,"M68 68h204",slate);
      text(h,170,89,data[0],18,clay,750);
      text(h,170,111,data[1],13);
      line(h,"M93 121h154",sand,1);
      reveal(h,100,18);
      foot("标题与署名据原报道 · 版面示意");
    } else {
      const h=group({"data-sun-document":state});
      const verdict=kind==="verdict";
      box(h,34,44,272,92,verdict?"#e9e2d5":paper,verdict?burgundy:sand);
      line(h,"M51 55h238M51 126h238",verdict?burgundy:sand,1);
      data.forEach((value,i)=>{
        const y=data.length===2?79+i*24:71+i*21;
        text(h,170,y,value,verdict&&i===0?19:14,i===0?(verdict?burgundy:clay):ink,i===0?750:600);
      });
      reveal(h);
      foot(verdict?"裁判结果摘要":"文书或据来源整理的摘要");
    }
  }

  window.tourSunZhigangStage={
    cards:Object.fromEntries(Object.entries(files).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
