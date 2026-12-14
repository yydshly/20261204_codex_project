(() => {
  "use strict";

  const cards={
    defense:["archive","威海湾 · 原有防线","北岸、刘公岛、南岸互相照应","日岛在南侧水道内。"],
    chart:["archive","法国国家图书馆藏 · 甲午时绘图","威海卫港与各处炮台的旧图","可以放大看当时的水道和据点。"],
    baichi:["archive","1月30日 · 百尺崖所","何大勋带新兵守城","何大勋遇难，部分守兵向西突围。"],
    escort:["archive","1月30日 · 南岸守军撤退","靖远等舰在湾内接应","陈万清率部分守军向西突围，身负重伤。"],
    civilboats:["archive","《清史稿》· 岸上的船户","沿岸也有被毁的民船","今天难以逐户核实船只去向。"],
    closed:["archive","2月初 · 两面受围","岸炮失去照应，外海舰队逼近","港内舰艇和岛上炮台仍在抵抗。"],
    dingyuan:["archive","2月4日夜至5日凌晨 · 定远","中雷后驶向东村外浅水","船只位置和尺度为示意。"],
    loss:["archive","后续夜袭 · 铁码头附近","来远、威远等舰沉没","图标各表示一艘有记载的舰船。"],
    scuttle:["archive","2月10日 · 刘公岛东侧","刘步蟾按安排毁掉定远","舰只已经搁浅。"],
    photo:["archive","荷兰国立博物馆藏 · 1895年2月9日","威海湾里仍能看到清军舰船","影像可放大。展品编号 RP-F-2001-7-1637B-16。"],
    ridao:["archive","日岛炮台 · 中国甲午战争博物馆馆员考述","萨镇冰奉令撤回刘公岛","弹药耗尽后，守军由海路撤回。"],
    wait:["archive","刘公岛 · 最后几天","舰船减少，外援没有到","余下守军仍在应战，弹药粮食渐缺。"],
    choice:["archive","岛内最后的争议","余舰突围还是交船停战","丁汝昌提议突围。另有军官和洋员主张停战。"],
    decision:["archive","2月11日夜至12日 · 刘公岛","丁汝昌自尽，舰队指挥中断","刘步蟾此前也已自尽。"],
    signed:["archive","2月14日 · 日舰松岛","双方签订《威海降约》","清方牛道员、日方伊东祐亨签字。"],
    handover:["archive","2月17日 · 威海湾","剩余舰船、炮台与军械被接收","镇远等舰被交出。康济另有安排。"],
    troops:["archive","《威海降约》第三、八款 · 官兵","岛上兵士分批登岸遣归","愿从威海走陆路的水兵可自行上岸。"],
    families:["archive","《威海降约》第九款 · 家属与其他老幼","愿走的老幼妇女可以乘中国船","离湾时，船可能受检查。"],
    residents:["archive","《威海降约》第七款 · 留岛居民","留下的人获准继续营生","这是条约文字，各家的去向没有全录。"],
    kangji:["archive","刘公岛 → 芝罘 · 有记录的一艘船","康济载走生还者与官员灵柩","萨镇冰带船赴烟台。"],
    hall:["archive","烟台 · 广仁堂寄柩所","丁汝昌、刘步蟾等人的灵柩上岸","其中数具暂存广仁堂。"],
    pay:["archive","1895年《申报》· 文登、荣成与烟台","有兵勇归家，后来去烟台补领军饷","报道留下了这一批人的经历。"],
    sites:["memory","今天 · 威海湾与刘公岛","提督署、水师学堂和日岛炮台遗址","甲午纪念地有陆上、岛上多处遗存。"],
    archae:["memory","2019年 · 定远舰遗址考古","海底沉舰与出水遗物","公开报道帮助把遗址与史料相对照。"],
  };
  const rows={
    defense:[["北山嘴","北岸"],["刘公岛","湾口中间"],["鹿角嘴","南岸"]],
    baichi:[["何大勋","带新兵守小城"],["留下的记录","守兵一部向西突围"]],
    escort:[["湾内靖远等舰","炮火接应"],["南岸陈万清部","向西突围"]],
    civilboats:[["湾内水师","要阻隔来敌"],["北岸部分船户","民船受损"]],
    closed:[["北岸","炮台失去"],["湾内","舰船被夹住"],["外海","日舰逼近"]],
    ridao:[["日岛","火炮损毁、缺弹"],["刘公岛","奉令带守军撤回"]],
    wait:[["舰艇","数量减少"],["物资","缺粮缺弹"],["援兵","没有到达"]],
    choice:[["丁汝昌","提出余舰突围"],["要求停战者","主张交船离岛"]],
    decision:[["定远管带","刘步蟾此前自尽"],["北洋海军提督","丁汝昌自尽"]],
    signed:[["牛昶昞","威海营务 · 清方"],["伊东祐亨","联合舰队司令 · 日方"]],
    handover:[["舰船与岸炮","列册交付"],["康济","留下供中方使用"]],
    troops:[["岛上守兵","护送登岸"],["舰上水兵","准走威海陆路"]],
    families:[["可以启程","自行搭中国船"],["离湾时","有可能查验"]],
    residents:[["想留下的人","获准继续营生"],["条款的限度","各家去向未尽载"]],
    hall:[["烟台港","康济上岸"],["广仁堂","暂存官员灵柩"]],
    pay:[["文登、荣成","部分兵勇返家"],["烟台","接通知补领军饷"]],
    sites:[["刘公岛","提督署、水师学堂"],["日岛","海上炮台遗址"]],
    archae:[["威海湾","公布确认沉舰"],["海底遗存","与文献对照"]],
  };
  const pictures={
    chart:["weihai-bnf-harbor.webp","港湾、岛屿与岸炮","Fauvel / Molteni","法国国家图书馆藏"],
    photo:["weihai-bay-fleet-1895.webp","停在湾内的清军舰船","1895年2月9日","荷兰国立博物馆藏"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,text,style="small",parent=art)=>words(parent,x,y,text,"tour-weihai-"+style);
    const line=(d,style,parent=art)=>path(parent,d,"tour-weihai-"+style);
    const appear=(node,i=0)=>move(node,[{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:480,delay:i*140,easing:"ease-out",fill:"both"});
    function ship(x,y,name,variant="warship"){
      const frame=svg(art,"g",{transform:"translate("+x+" "+y+")","data-weihai-vessel":name});
      const image=svg(frame,"g");
      // Draw the silhouette separately from its waterline, so it can move on the water.
      line(variant==="small"?"M-22 1h45l-8 6h-29zm9 0v-7H9v7":
        "M-28 2h57l-10 9h-34zm9 0v-8h36v8m-31-8v-8h6v8m11 0v-12h7v12",variant==="small"?"torpedo":"hull",image);
      line("M-30 14q8-4 16 0t16 0t16 0t16 0","wave",frame);
      return image;
    }
    label(17,58,title,"title");
    if(pictures[state]){
      const [file,subject,date,credit]=pictures[state];
      svg(art,"image",{x:18,y:67,width:151,height:76,href:"assets/tour/sources/"+file,
        preserveAspectRatio:"xMidYMid meet","data-weihai-image":state});
      label(177,90,subject,"label");
      label(177,111,date);
      label(177,133,credit);
      return;
    }

    if(["dingyuan","scuttle","loss","kangji"].includes(state)){
      const fleets=state==="loss"?[["来远",63],["威远",171]]:
        state==="kangji"?[["康济",103]]:state==="dingyuan"?[["鱼雷艇",74],["定远",222]]:[["定远",159]];
      for(const [name,x] of fleets){
        const vessel=ship(x,97,name,name==="鱼雷艇"?"small":"warship");
        label(x,127,name,"center");
        const motion=name==="鱼雷艇"?[{transform:"translateX(-22px)"},{transform:"translateX(13px)"}]:
          state==="loss"?[{opacity:1,transform:"translateY(0)"},{opacity:.45,transform:"translateY(7px)"}]:
          state==="scuttle"?[{opacity:1},{opacity:.34}]:
          [{transform:"translateY(2px)"},{transform:"translateY(-1px)"},{transform:"translateY(0)"}];
        move(vessel,motion,{duration:1350,fill:"both",easing:"ease-in-out"});
      }
      if(state==="dingyuan")line("M111 98h59m-7-4 7 4-7 4","bearing");
      if(state==="kangji"){
        label(162,91,"生还者和官员灵柩","label");
        label(162,112,"向烟台西行");
      }
      if(state==="loss")label(226,98,"铁码头附近");
      if(state==="scuttle")label(221,96,"东村外浅水");
      label(17,148,detail);
      return;
    }

    const items=rows[state];
    const width=items.length===3?96:146;
    items.forEach(([main,hint],i)=>{
      const x=17+i*(width+11);
      const tile=svg(art,"g");
      svg(tile,"rect",{x,y:73,width,height:49,rx:3,class:"tour-weihai-paper"});
      label(x+8,92,main,"label",tile);
      label(x+8,110,hint,"small",tile);
      appear(tile,i);
    });
    label(17,144,detail);
  }

  window.tourWeihaiStage={cards,draw};
})();
