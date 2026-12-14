(() => {
  "use strict";

  const copy = {
    shared:["清口 · 两股水往东，漕船向西北","粮船在这段借黄河逆水去徐州。"],
    silt:["清口 · 沙堆浅了航道","泥沙留在河底，船底容易碰到浅滩。"],
    flood:["决口 · 河水漫入田地和住处","决口示意，不表示某一处村落。"],
    newChannel:["南阳新河 · 从湖东另开一段","南阳镇向南，经夏镇到留城接旧河。"],
    newTraffic:["新渠通航 · 粮船改从湖东走","船从留城一带向北，经夏镇到南阳镇。"],
    spread:["分水以后 · 流得慢，沙容易落下","图示原理，沙点不表示实际泥沙量。"],
    scour:["束水攻沙 · 急水把沙往下带","堵住分水口，让水集中走主河槽。"],
    near:["平水时 · 缕堤把水收在主槽","靠近河槽的缕堤帮助束水冲沙。"],
    far:["近堤外面 · 再筑一道遥堤","两层堤之间给涨水留出地方。"],
    high:["涨水时 · 水越缕堤，遥堤挡外溢","剖面示意，水位和堤高不按比例。"],
    storage:["高家堰 · 蓄住西边来的淮水","洪泽一带先蓄水，再从北面的清口泄出。"],
    flush:["蓄清刷黄 · 两股水合流带沙往东","淮水含沙较少，在清口汇进黄河。"],
    gate:["改运口 · 入口朝向淮水","漕船过闸，减少黄水直冲漕道。"],
    open:["1579年冬 · 两河工程告成","黄淮暂安，粮船一度能顺利通过。"],
    backwater:["清口出水受阻 · 湖边低处也会受淹","图示壅水风险，不指认某一次水灾成因。"],
  };

  function create(parent, {svg,motion}) {
    const width=340, height=162;
    const panel=svg(parent,"svg",{class:"tour-river-section",viewBox:`0 0 ${width} ${height}`,role:"img",visibility:"hidden"});
    svg(panel,"rect",{class:"tour-river-section-paper",x:1,y:1,width:width-2,height:height-2,rx:5});
    const title=svg(panel,"text",{x:15,y:25,class:"tour-river-section-title"});
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const detail=svg(panel,"text",{x:15,y:150,class:"tour-river-section-caption"});
    let anchor, elapsed, flows=[], rise=null, progress=-1;

    const path=(d,kind,into=art)=>svg(into,"path",{d,class:"tour-pan-"+kind});
    function label(x,y,text,kind="label"){
      svg(art,"text",{x,y,class:"tour-pan-"+kind,"text-anchor":"middle"}).textContent=text;
    }
    function channel(d,kind,size=12){
      const line=path(d,kind);
      line.setAttribute("stroke-width",size);
      return line;
    }
    function current(line,kind,order,offset=0,travel=1) {
      const mark=svg(art,"g",{"data-current":kind});
      if(kind==="sand") svg(mark,"circle",{r:2.6,class:"tour-pan-sand"});
      else if(kind==="boat") path("M-10 0h21l-4 5H-6zM0 0v-11l7 9H0","boat",mark);
      else path("M-7 0H6M1-4l5 4-5 4","current",mark);
      flows.push({line,mark,order,offset,travel,length:line.getTotalLength()});
    }
    function house(x,y){
      path(`M${x} ${y}l8-8 8 8v10h-16z`,"landmark");
    }
    function meeting(state){
      const huai=channel("M27 113Q101 113 151 81","blue");
      const yellow=channel("M31 50Q104 50 151 81H310","ochre");
      const bank=channel("M190 126q-18-29-39-45Q104 50 31 50","canal",4);
      label(61,39,"黄河来水");
      label(57,128,"淮水");
      label(231,57,"黄淮向东");
      label(149,106,"清口");
      label(229,123,"运河");
      if(state==="silt"){
        path("M143 86q19-16 40-8t29 7z","deposit");
        label(230,103,"浅滩积沙","warning");
        current(bank,"boat",.23,0,.25);
      }else if(state==="flood"){
        const spill=channel("M208 81q17 12 36 23t57 11","blue",10);
        house(275,98);
        house(295,100);
        current(spill,"water",0);
        label(277,132,"田地和住处","warning");
      }else{
        current(huai,"water",0);
        current(yellow,"water",.12);
        current(bank,"boat",.30);
      }
    }
    function sediment(state){
      const holding=state==="scour";
      const main=channel("M24 83Q159 85 315 83","ochre",holding?15:24);
      const branch="M113 83q43-29 100-30";
      if(holding){
        path("M25 72Q159 74 315 72M25 95Q159 97 315 95","dyke");
        path("M124 65l7 13m-2-18 8 16","repair");
      }else{
        channel(branch,"ochre",12);
        path("M132 96q49-13 105 0v6H132zM169 62q15-10 38-7l-5 8z","deposit");
      }
      label(60,53,holding?"来水收窄":"河水分散");
      label(261,121,holding?"沙随急水下行":"部分泥沙沉积");
      [0,.12,.24,.36,.43].forEach((order,i)=>current(main,"sand",order,.04+i*.07,holding?.93-i*.115:.50-i*.03));
      current(main,"water",0,0,holding?1:.59);
    }
    function canal(state){
      path("M83 54q-30 19-13 41 8 15 45 15 42-7 27-26-3-17-34-24z","pool");
      path("M62 44Q20 80 51 123H268","old-canal");
      const northbound=state==="newTraffic";
      const route=channel(northbound?"M268 123Q206 114 188 80T63 44":"M63 44Q170 46 188 80t80 43","canal",4);
      label(55,37,"南阳镇");
      label(91,88,"昭阳湖");
      label(228,76,"夏镇");
      label(291,126,"留城");
      label(62,134,"旧漕道");
      current(route,northbound?"boat":"water",0);
    }
    function section(state){
      path("M14 108H97l28 21h90l28-21h83","earth");
      path("M108 116H232l-17 13h-90z","muddy");
      const flooded=path("M60 82H280v26h-37l-28 21h-90l-28-21H60z","muddy");
      rise=state==="high" ? flooded : null;
      if(!rise) flooded.remove();
      path("M83 108l12-20 13 20m124 0 13-20 12 20","near");
      path("M32 108l14-48 15 48m219 0 14-48 14 48",state==="near"?"standby":"dyke");
      label(46,55,"遥堤");
      label(95,76,"缕堤");
      label(170,71,state==="high"?"涨水进入两堤之间":"黄河主槽");
      label(245,76,"缕堤");
      label(294,55,"遥堤");
    }
    function clearWater(state){
      const fromLake=channel("M30 109H92q29 0 69-36","blue",state==="storage"?18:12);
      const yellow=channel("M36 47Q104 47 161 73H311","ochre",14);
      const toGate=channel("M192 128q-14-35-31-55Q104 47 36 47","canal",4);
      label(62,41,"黄河");
      label(56,131,"湖荡 · 淮水");
      label(169,95,"清口");
      label(274,56,"旧海口方向");
      if(state==="storage"){
        path("M105 92l13 10 13 24","repair");
        label(155,119,"高家堰");
        current(fromLake,"water",.05);
      }else if(state==="backwater"){
        path("M147 68q18-10 38 5v7h-38z","deposit");
        rise=path("M19 93q38-10 77 7l-3 20H19z","pool");
        house(29,79);
        label(76,68,"低洼处","warning");
        current(fromLake,"water",0,.05,.58);
      }else if(state==="gate"){
        path("M174 102l17-5M178 109l17-5","repair");
        label(219,119,"运口 · 闸");
        current(toGate,"boat",0);
      }else{
        label(230,113,"运河");
        current(fromLake,"water",0);
        current(yellow,"water",.20,.32,.68);
        [.08,.2,.34].forEach(order=>current(yellow,"sand",order,.43,.57));
        if(state==="open")current(toGate,"boat",.32);
      }
    }

    function advance() {
      if(!elapsed) return;
      const t=motion.matches ? 1 : Math.max(0,Math.min(1,elapsed()/2450));
      if(t===progress) return;
      progress=t;
      for(const {line,mark,order,offset,travel,length} of flows){
        const fraction=offset+travel*Math.max(0,Math.min(1,(t-order)/(1-order)));
        const at=line.getPointAtLength(length*fraction);
        const next=line.getPointAtLength(length*fraction+(fraction<.99?1:-1));
        const angle=Math.atan2(next.y-at.y,next.x-at.x)*180/Math.PI+(fraction<.99?0:180);
        mark.setAttribute("transform",`translate(${at.x} ${at.y}) rotate(${angle})`);
      }
      if(rise)rise.style.clipPath=`inset(${(1-t)*70}% 0 0)`;
    }
    function position(project,mapWidth,mapHeight,occupied,topInset,bottomInset) {
      if(!anchor) return;
      const small=mapWidth<490;
      const w=Math.min(small?272:340,mapWidth-24);
      const h=height*w/width;
      const top=Math.max(48,topInset??48), bottom=Math.max(top,(bottomInset??mapHeight-54)-h-8);
      const [x,y]=project(anchor.coords);
      const right=mapWidth-w-10;
      const around=Math.min(bottom,Math.max(top,y-h-30));
      const choices=[[10,top],[right,top],[10,around],[right,around],[10,bottom],[right,bottom]];
      const fits=([l,t])=>occupied.every(([a,b,c,d])=>l+w<a||l>c||t+h<b||t>d);
      const [left,upper]=choices.find(fits)??choices[0];
      for (const [key,value] of Object.entries({x:left,y:upper,width:w,height:h}))panel.setAttribute(key,value);
      panel.removeAttribute("visibility");
      occupied.push([left-4,upper-4,left+w+4,upper+h+4]);
    }
    position.state=(state,site,clock)=>{
      art.replaceChildren();
      flows=[];
      rise=null;
      progress=-1;
      anchor=state==="clear"?null:site;
      if(!anchor){
        panel.setAttribute("visibility","hidden");
        elapsed=null;
        return;
      }
      panel.dataset.state=state;
      [title.textContent,detail.textContent]=copy[state];
      panel.setAttribute("aria-label",copy[state].join("。"));
      if(["near","far","high"].includes(state))section(state);
      else if(["spread","scour"].includes(state))sediment(state);
      else if(["shared","silt","flood"].includes(state))meeting(state);
      else if(state==="newChannel"||state==="newTraffic")canal(state);
      else clearWater(state);
      elapsed=clock;
      advance();
    };
    position.advance=advance;
    position.pending=()=>Boolean(elapsed && progress<1 && (flows.length || rise));
    return position;
  }

  window.createTourPanRiverStage=create;
})();
