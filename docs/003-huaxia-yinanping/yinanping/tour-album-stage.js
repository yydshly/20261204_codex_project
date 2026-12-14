(() => {
  "use strict";
  // Blank print backs stand for the sixteen photographs. No atrocity images are reproduced.
  const cards={
    start:["archive","南京 · 一组照片的去向","日军拍下的照片，怎样进了法庭？","1938年加印，1947年出示"],
    film:["paper","史实与电影 · 店名","罗瑾在华东照相馆做学徒","电影《南京照相馆》里叫吉祥照相馆"],
    rolls:["archive","1938年1月 · 华东照相馆","一名日军军官送来两卷胶卷","罗瑾冲洗时发现日军暴行的影像"],
    prints:["paper","加印 · 相纸背面示意","罗瑾从中选出十六张","16 张"],
    cover:["paper","硬纸封面 · 字样提示","相册只有手掌大小","封面有罗瑾手写的「耻」字"],
    bed:["archive","据罗瑾回忆 · 毗卢寺","罗瑾把相册带到了宿舍","1940年，藏在床板下面"],
    wall:["archive","据罗瑾回忆 · 寺内搜查","相册转藏墙洞","1941年初，用泥封住洞口"],
    lost:["archive","据罗瑾回忆 · 数日后","再去找，墙洞里已经空了","罗瑾后来离开了南京"],
    found:["archive","据吴旋回忆 · 毗卢寺","他在草丛里捡到一本小册子","翻开一看，里面是日军暴行的照片"],
    gap:["archive","两份回忆 · 中间经过不详","没有证据表明两人当面交接","罗瑾所藏与吴旋所见"],
    hide:["archive","据吴旋回忆 · 在寺里","相册藏进了佛像底座的缝隙","夜里经过时，伸手摸一摸"],
    case:["archive","据吴旋回忆 · 离开时","这一次，相册跟着吴旋走","他把它放在随身小箱的最底层"],
    submit:["paper","1946年 · 南京征集证据","吴旋把相册交给市临时参议会","市民呈送，参议会转交"],
    petition:["paper","吴旋呈文 · 档案影像","从右往左读，左侧有附件和署名","正文、附件、署名"],
    request:["paper","吴旋呈文 · 节录","他想在审讯后取回原片","「仍请原片赐还以作纪念」"],
    inventory:["paper","吴旋呈文 · 附件","相册与照片都写进了呈文","「附呈照片册一本照片十六张」"],
    forward:["paper","南京市临时参议会 · 急件","参议会把材料送往军事法庭","附吴旋的呈文和相册"],
    dossier:["archive","二史馆 · 同一组档案","存下来的，还有两件文书","相册、呈文和转送公函"],
    trial:["archive","1947年2月 · 南京军事法庭","公审谷寿夫时出示","京字第一号证据"],
    verdict:["archive","1947年3月10日 · 判决","军事法庭判处谷寿夫死刑","相册是审理此案的证据之一"],
    recognise:["memory","据吴旋女儿回忆 · 南京","她陪父亲去看相册","在二史馆的展厅里，吴旋认出了它"],
    shop:["memory","1985年 · 福建大田","罗瑾又开了一家照相馆","店名叫「上海照相」"],
    rattle:["memory","学徒郭雪玉的回忆 · 大田","小孩子来拍照时","师傅拿拨浪鼓逗他们笑"],
    copy:["memory","南京 · 江东门","罗瑾认出了自己洗印的照片","纪念馆展出过复制件"],
    original:["archive","南京 · 原件和复制件","相册原件藏在中国第二历史档案馆","二史馆曾向纪念馆提供复制展品"],
    reunion:["memory","1995年 · 在南京重逢","两人站在当年的照片前合影","左为罗瑾，右为吴旋"],
    memory:["memory","2015年 · 联合国教科文组织","《南京大屠杀档案》入选","《世界记忆名录》"],
    next:["archive","下一站 · 1938年3月","滕县守军留下的电报","王铭章和守城将士"],
  };
  function draw({panel,state,title,detail,svg,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(x,y,value,style="note")=>{
      words(art,x,y,value,"tour-album-"+style);
      return art.lastElementChild;
    };
    const box=(x,y,width,height,fill="#efe7d3",stroke="#b7a581")=>
      svg(art,"rect",{x,y,width,height,rx:2,fill,stroke});
    const show=(node,delay=0)=>move(node,[{opacity:0,translate:"0 4px"},{opacity:1,translate:"0 0"}],
      {duration:380,delay,easing:"ease-out"});
    const ink=(d,stroke="#755339",width=1.7)=>svg(art,"path",{d,fill:"none",stroke,"stroke-width":width,"stroke-linecap":"round"});
    text(17,57,title,"heading");
    if(state==="petition"){
      show(svg(art,"image",{x:17,y:65,width:145,height:84,href:"assets/tour/sources/nanjing-wu-petition.webp"}));
      text(179,91,"随相册交出的呈文");
      text(179,118,"吴旋署名","strong");
      ink("M171 116H123L65 116","#8c3b28",1.2);
      return;
    }
    if(state==="prints"){
      for(let i=0;i<16;i++){
        const x=19+i%8*25, y=69+Math.floor(i/8)*26;
        const print=svg(art,"g",{"data-print":i+1});
        svg(print,"rect",{x,y,width:20,height:22,rx:1,fill:"#fffcf0",stroke:"#907c5b"});
        svg(print,"path",{d:"M"+(x+4)+" "+(y+5)+"h12v12h-12Z",fill:"#e1d7c2"});
        show(print,i*48);
      }
      text(245,101,detail,"strong");
      return;
    }
    if(state==="gap"||state==="dossier"||state==="reunion"){
      if(state==="dossier"){
        ["相册 1 册","呈文 1 件","公函 1 件"].forEach((label,i)=>{
          const x=18+i*105;
          box(x,69,93,47,i?"#f4eedb":"#e4d5ba");
          show(text(x+14,98,label),i*200);
        });
      }else if(state==="gap"){
        box(18,68,117,51);box(205,68,117,51,"#e1e8dc");
        text(31,88,"罗瑾藏在");text(31,109,"墙洞里","strong");
        text(218,88,"吴旋捡于");text(218,109,"草丛中","strong");
        show(text(147,98,"不详","missing"));
      }else{
        ["罗瑾 · 加印","吴旋 · 保管"].forEach((label,i)=>{
          const x=16+i*158;
          box(x,69,148,48,i?"#e1e8dc":"#f0e1ca");
          const crop=svg(art,"svg",{x:x+2,y:70,width:45,height:45,viewBox:(192+i*96)+" 0 96 96"});
          svg(crop,"image",{width:384,height:96,href:"assets/tour/portraits/republic-album.svg"});
          show(text(x+51,98,label),i*130);
        });
      }
      return;
    }
    if(state==="trial"||state==="memory"||state==="request"||state==="inventory"){
      box(17,69,305,49);
      show(text(32,101,detail,"quote"));
      return;
    }
    const icon=svg(art,"g",{transform:"translate(18 67)"});
    const shape=(d,fill,stroke="#674f39")=>svg(icon,"path",{d,fill,stroke,"stroke-width":1.6,"stroke-linejoin":"round"});
    if(state==="rolls"){
      for(const x of [4,36]){
        const reel=svg(icon,"g",{transform:"translate("+x+" 6)"});
        svg(reel,"rect",{x:0,y:0,width:22,height:39,rx:3,fill:"#354e47"});
        svg(reel,"rect",{x:0,y:8,width:22,height:24,fill:"#cba065"});
        svg(reel,"path",{d:"M-2 0h26M-2 39h26",stroke:"#3e372f","stroke-width":3});
      }
    }else if(state==="wall"||state==="lost"){
      for(let y=4;y<=42;y+=19)shape("M0 "+y+"h65","none");
      shape("M14 4v19m25-19v19M30 23v19m25-19v19","none");
      shape("M13 13H50V37H13Z","#534739");
      if(state==="wall")shape("M17 16h28v17H17Z","#c2935d");
    }else if(state==="case"||state==="hide"||state==="bed"){
      shape("M3 12h60v32H3Z","#9f8155");
      shape("M3 17h60V5H3ZM23 5V1h20v4","#cbaa70");
      shape("M25 15h13v9H25Z","#f5e5bd");
      shape("M11 34H56V40H11Z","#eee1c6");
    }else if(state==="rattle"||state==="shop"){
      shape("M4 14h50v30H4Z M13 14V8H27V14","#3e4a41");
      svg(icon,"circle",{cx:29,cy:29,r:10,fill:"#c7b699",stroke:"#372b1f"});
      svg(icon,"circle",{cx:29,cy:29,r:6,fill:"#3b4c4a"});
      if(state==="rattle"){
        shape("M52 12V37","none");
        svg(icon,"circle",{cx:52,cy:12,r:10,fill:"#ad6241",stroke:"#74412e"});
        shape("M42 10l-5 6M62 10l5 6","none");
      }
    }else if(state==="next"||state==="submit"||state==="forward"){
      shape("M3 8H63V45H3Z","#eee1c6");
      shape("M3 8l30 23L63 8","none");
    }else{
      shape("M3 4H63V47H3Z","#ad855d");
      shape("M6 40H63V45H6Z","#e4d1a6");
      shape("M11 4V40","none");
      if(state==="cover")text(42,98,"耻","strong");
      else shape("M22 14h29V31H22Z","#f0e4c6");
    }
    show(icon);
    show(text(94,98,detail),120);
  }
  window.tourAlbumStage={cards,draw};
})();
