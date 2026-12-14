(() => {
  const cards={
    "two-places":["compare","先认地图上的两处",["长安","关中 · 汉朝廷","临淄","山东 · 齐国"]],
    granary:["scroll","临淄 · 淳于意曾任太仓官",["太仓官","管理官仓"]],
    medical:["scroll","淳于意也学过医",["公乘阳庆 · 齐地老师","《史记》称淳于意为仓公"]],
    accusation:["scroll","《史记》所记 · 有人上书控告",["被告者 · 淳于意","控告的具体内容未载"]],
    custody:["compare","《汉书》所记 · 朝廷下令拘送",["齐地","淳于意获罪","长安","押往京师关押"]],
    gaps:["compare","案卷里还缺什么",["史书写了","获罪，被押往长安","史书未写明","罪名、原拟哪种肉刑"]],
    daughters:["family","临行前 · 淳于家有五个女儿"],
    decision:["compare","幼女缇萦决定随父西行",["淳于意","被押往京师","缇萦","跟着父亲一起去"]],
    dates:["compare","两处纪年不同",["前167年 · 本篇采用","《史记》本纪、《汉书》","文帝四年 · 另一说","《史记》淳于意本传"]],
    journey:["journey","缇萦随父从齐地到了长安"],
    "road-unknown":["journey","西行 · 途中站点未详"],
    arrived:["compare","长安是史书留下的终点",["淳于意","被拘送到长安","缇萦","到了长安后上书"]],
    petition:["scroll","缇萦上书 · 先说父亲的处境",["《汉书·刑法志》所载","替父亲陈情"]],
    character:["scroll","上书里的第一层意思",["她说父亲在齐地做官时","乡人称他廉洁公正"]],
    argument:["compare","她接着问，受刑之后怎样改过",["受刑以后","身体损伤难以恢复","日子往后过","想改过也没有出路"]],
    redemption:["scroll","她提出以自己的自由替父赎刑",["妾愿没入为官婢","以赎父刑罪，使得自新。"]],
    submitted:["scroll","上书呈到皇帝面前",["史书保存陈情文字","递送经过和是否面见未详"]],
    decree:["scroll","文帝诏令 · 回应永久性的刑伤",["先教导、给改过出路","命有关官吏拟定改刑条文"]],
    replacement:["compare","诏令要求为几种肉刑另定替代",["原有处罚","会留下永久伤害","改用其他刑罚","由大臣拟定条文"]],
    term:["scroll","诏令也谈到服役的期限",["按罪行轻重定期限","符合条件者，期满可免"]],
    officials:["compare","两位大臣拟好条文呈报",["张苍","丞相","冯敬","御史大夫"]],
    "reform-labor":["statute","张苍、冯敬奏议 · 文帝批准",0],
    "reform-cane":["statute","两种旧刑改用笞刑",1],
    "reform-capital":["statute","有一类旧刑改判死刑",2],
    consequence:["scroll","替代办法实行后，重笞仍造成死亡",["《汉书·刑法志》","文帝改刑后的执行结果"]],
    "first-reduction":["reduce","景帝即位第一年 · 第一次减笞",1],
    "second-reduction":["reduce","景帝中元六年 · 第二次减笞",2],
    limits:["scroll","景帝后来还规定执行限制",["减轻处罚仍需看执行结果","《汉书》接着记录了后续调整"]],
    fate:["compare","父女后续的记载并不一样",["缇萦","上书后的行迹未详"],["淳于意","《史记》又写他居家"]],
    records:["scroll","《史记》后来还记了淳于意的医案",["朝廷问他诊治过哪些人","本案最终判词未详"]],
    legacy:["compare","《汉书·刑法志》把两份文字并列",["缇萦上书","替父亲求改过机会","文帝诏令","命大臣另定刑罚"]],
    next:["scroll","下一篇 · 晁错与大封国",["仍从长安出发","接着看景帝时的削藩"]],
  };
  const reform=[
    ["黥（脸上刺字）","带刑具服劳役"],
    ["劓、斩左足","分别改为两档笞刑"],
    ["斩右足","改为死刑"],
  ];
  const reductions=[[500,300,200],[300,200,100]];

  function draw({panel,state,svg,move}) {
    const [kind,,data]=cards[state];
    const ink="#394f47", clay="#864f3c", slate="#426d69", linen="#f5ead2", moss="#dbe6d8", rim="#a68c6d";
    const root=svg(panel,"g",{class:"tour-tiying-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const at=(x,y,parent=root)=>group(parent,{transform:"translate("+x+" "+y+")"});
    function box(parent,x,y,width,height,fill=linen,stroke=rim) {
      return svg(parent,"rect",{x,y,width,height,fill,stroke,rx:3});
    }
    function path(parent,d,stroke=ink,fill="none",width=1.6,attrs={}) {
      return svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    }
    function text(parent,x,y,value,size=14,fill=ink,weight=600) {
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":weight,"text-anchor":"middle"}).textContent=value;
    }
    function reveal(node,delay=0,y=8) {
      move(node,[{opacity:0,transform:"translateY("+y+"px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:620,delay,easing:"ease-out"});
    }
    function person(x,y,color,parent=root) {
      const figure=at(x,y,parent);
      svg(figure,"circle",{cx:0,cy:-15,r:4.5,fill:color});
      path(figure,"M-6 2l3-11h6l4 11 5 5h-24z",color,color,1.5);
      return figure;
    }
    const foot=value=>text(root,170,153,value,12,slate);

    if(kind==="compare"){
      const pairs=data.length===4?[[data[0],data[1]],[data[2],data[3]]]:data;
      pairs.forEach(([headline,detail],index)=>{
        const h=group();
        const x=84+index*172;
        box(h,x-75,52,150,78,index?moss:linen,index?slate:rim);
        text(h,x,81,headline,16,index?slate:clay,700);
        text(h,x,106,detail,13);
        reveal(h,index*210);
      });
      foot("按本幕所引材料整理");
    } else if(kind==="scroll"){
      const h=group(root,{"data-tiying-document":state});
      box(h,37,45,266,92,linen,rim);
      for(let x=45;x<=296;x+=15)path(h,"M"+x+" 47v85",rim,"none",.8,{opacity:.5});
      path(h,"M35 53h270m-270 76h270",clay,"none",1.6);
      box(h,53,61,234,56,"#f9efd8",rim);
      data.forEach((value,index)=>text(h,170,83+index*22,value,15,index?ink:clay));
      reveal(h);
      foot(state==="redemption"?"《汉书·刑法志》节录 · 简册为示意":"文书或据史料整理的摘要");
    } else if(kind==="family"){
      for(let i=0;i<5;i++){
        const h=group();
        const x=60+i*55;
        person(x,107,i===4?clay:slate,h);
        if(i===4)text(h,x,130,"缇萦",14,clay,700);
        reveal(h,i*100);
      }
      foot("史载有五女 · 缇萦最小");
    } else if(kind==="journey"){
      const track=path(root,"M267 88C218 79 137 96 71 88",rim,"none",1.6,{"stroke-dasharray":"4 4"});
      path(root,"M79 82l-9 6 9 6",clay,"none",2);
      text(root,267,63,"齐地 · 临淄",15,slate);
      text(root,73,63,"汉都 · 长安",15,clay);
      const pair=group(root,{"data-tiying-motion":"journey"});
      person(-9,0,slate,pair);
      person(14,3,clay,pair);
      const length=track.getTotalLength();
      const arrival=track.getPointAtLength(length*.84);
      pair.setAttribute("transform","translate("+arrival.x+" "+arrival.y+")");
      if(state==="journey"){
        const roadFrames=Array.from({length:13},(_,i)=>{
          const point=track.getPointAtLength(length*(.12+i*.06));
          return {transform:"translate("+point.x+"px,"+(point.y-i%2)+"px)"};
        });
        move(pair,roadFrames,{duration:2300,easing:"ease-in-out"});
      }
      text(root,170,125,state==="journey"?"左 · 淳于意　右 · 缇萦":"这里只说明往西的方向",13);
      foot("途中行程及停留处未详");
    } else if(kind==="statute"){
      text(root,88,58,"原刑名",13,slate);
      text(root,245,58,"替代办法",13,slate);
      reform.forEach(([previous,updated],index)=>{
        const y=65+index*24,h=group(root,{"data-tiying-reform-row":index});
        box(h,25,y,290,22,index===data?moss:linen,index===data?slate:rim);
        text(h,89,y+15,previous,13,index===data?clay:ink);
        text(h,174,y+15,"→",13,slate);
        text(h,250,y+15,updated,13);
        if(index===data)reveal(h,100,5);
      });
      foot("《汉书·刑法志》记载的替换办法");
    } else if(kind==="reduce"){
      const columns=["文帝时","景帝第一次","景帝第二次"];
      columns.forEach((column,index)=>{
        const center=66+104*index;
        const h=group(root,{"data-tiying-reduction":index});
        box(h,center-45,47,90,85,index===data?moss:linen,index===data?slate:rim);
        text(h,center,66,column,13,slate);
        reductions.forEach((numbers,kind)=>{
          text(h,center,88+25*kind,index<=data?String(numbers[index]):"—",18,index===data?clay:ink,750);
        });
        if(index<data)text(root,center+52,92,"→",14,slate);
        if(index===data)reveal(h,110);
      });
      foot("上下两行分别对应原有的两档笞数");
    }
  }

  window.tourTiyingStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
