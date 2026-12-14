(() => {
  "use strict";

  const cards={
    northeast:["archive","1931年以后 · 东北","日本占领东北多地","东北占领底色为015的1936年例。"],
    chahar:["archive","1933年 · 认清察哈尔","张家口是察哈尔省会","往东是热河省，承德为当时省会。"],
    alliance:["archive","1933年5月26日 · 张家口","察哈尔民众抗日同盟军成立","冯玉祥、吉鸿昌、方振武等共同组织。"],
    counties:["archive","1933年夏 · 察北","同盟军收复三县","地名沿用当时县名，各点标所在区域。"],
    duolun:["archive","1933年7月12日 · 察哈尔","同盟军攻下多伦","此前已收复康保、宝昌、沽源。"],
    setback:["archive","局势反转 · 察哈尔","日伪军反扑，同盟军遭封锁","日方反扑与南京方面施压同时影响战局。"],
    disband:["archive","1933年秋 · 同盟军失败","冯玉祥已离开，吉鸿昌后来去天津","关于全体士卒的去向，材料未逐人记载。"],
    press:["paper","1934年 · 天津红楼","家中设秘密印刷所","《民族战旗》是抗日刊物。"],
    arrest:["archive","1934年11月9日 · 天津法租界","吉鸿昌遇袭受伤，随后被拘捕","这里只标租界一带，不标遇袭建筑。"],
    timer:["archive","天津 · 胡红霞接到消息","她设法在移交之前救人","下幕分别看求援和移交的方向。"],
    paper:["paper","胡红霞 · 在天津奔走","向英文报纸反映情况","营救经过据人大图书馆家书博物馆。"],
    lawyer:["paper","胡红霞 · 仍在设法阻止移交","考虑卖房，请法国律师","这是当时的设想。"],
    split:["archive","1934年11月 · 从天津分开的两条路","妻子往南求援，丈夫被押往西北","图线只示起讫和方向。"],
    letter:["paper","1934年11月24日 · 狱中短札","吉鸿昌写给胡红霞","可打开中央档案馆联合刊出的书影。"],
    school:["paper","家书里的嘱托 · 天津","请喻先生照料小儿上学","图上线条表示嘱托指向。"],
    elder:["paper","家书里的嘱托 · 老人","请几个弟弟照应继母","此处只呈现信中留下的安排。"],
    death:["archive","1934年11月24日 · 北平","吉鸿昌遇害","旧址在今北京炮局胡同一带。"],
    family:["memory","吉瑞芝后来回忆 · 家人生活","母亲带着她度过艰难日子","摘述自女儿吉瑞芝的回忆。"],
    remember:["memory","河南扶沟 · 家乡","女儿后来随母亲回乡扫墓","她们还到河南多地讲起父亲。"],
    certificate:["memory","1953年 · 胡红霞领证","家人留下烈属纪念证","据女儿口述及保存下来的纪念证。"],
  };
  const rows={
    northeast:[["1931年","九一八事变"],["1932年","伪满洲国成立"]],
    chahar:[["张家口","察哈尔省会"],["承德","热河省会"],["古北口","长城关口"]],
    alliance:[["冯玉祥","总司令"],["吉鸿昌","前敌总指挥"],["方振武","前敌总司令"]],
    counties:[["康保","收复"],["宝昌","收复"],["沽源","收复"]],
    duolun:[["多伦","1933年7月12日"],["察北","此前已收复三县"]],
    setback:[["北面","日伪军反扑"],["南京方面","施压、封锁"]],
    disband:[["1933年8月","冯玉祥离开张家口"],["1933年秋","同盟军失败"]],
    press:[["红楼","一家人的住处"],["秘密印刷所","《民族战旗》"]],
    arrest:[["11月9日","法租界内遇袭"],["租界当局","拘捕吉鸿昌"]],
    timer:[["吉鸿昌","仍在租界当局手中"],["胡红霞","寻求营救"]],
    paper:[["天津","找英文报纸"],["泰安","找冯玉祥"]],
    lawyer:[["筹钱","考虑卖掉租界里的房子"],["交涉","想请法国律师"]],
    split:[["胡红霞 → 泰安","向南找冯玉祥","help"],["吉鸿昌 → 北平","向西北被移交","danger"]],
    school:[["家中余产","留作教养子女"],["小儿在天津","托喻先生照料上学"]],
    elder:[["继母","信里另有安排"],["弟弟们","受托照应"]],
    death:[["北平陆军监狱","今炮局胡同一带"],["家书","留给胡红霞"]],
    family:[["胡红霞","照料孩子"],["吉瑞芝","后来讲起家里的事"]],
    remember:[["胡红霞","回乡扫墓"],["吉瑞芝","在河南讲述父亲"]],
    certificate:[["1953年","颁发烈属纪念证"],["胡红霞","作为家属领受"]],
  };

  function draw({panel,state,title,detail,svg,words,move}){
    const content=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-ji-hongchang-"+style);
    const paper=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-ji-hongchang-paper"});
    const reveal=(item,delay=0)=>move(item,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:430,delay,easing:"ease-out"});
    text(content,17,55,title,"title");
    if(state==="letter"){
      const page=svg(content,"g",{"data-ji-archive":"letter"});
      paper(page,17,64,136,74);
      svg(page,"image",{x:20,y:66,width:130,height:70,href:"assets/tour/sources/ji-hongchang-letter.webp"});
      text(content,162,83,"1934年狱中家书书影","label");
      text(content,162,104,"致妻子胡红霞","detail");
      text(content,162,125,"可打开图片放大阅读","detail");
      reveal(page);
      return;
    }
    const values=rows[state];
    const width=values.length===3?98:148;
    values.forEach(([label,description,tone],index)=>{
      const x=17+index*(width+6);
      const entry=svg(content,"g",{"data-ji-label":label,"data-ji-tone":tone ?? "neutral"});
      paper(entry,x,64,width,45);
      text(entry,x+8,83,label,"label");
      text(entry,x+8,100,description,"detail");
      reveal(entry,index*130);
    });
    text(content,17,123,detail,"detail");
  }

  window.tourJiHongchangStage={cards,draw};
})();
