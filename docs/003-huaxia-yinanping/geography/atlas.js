(() => {
  const $ = id => document.getElementById(id);
  const chapters = window.GEO_CHAPTERS, lenses = window.GEO_LENSES;
  let current = -1, before = false, wide = false;

  function element(name, text) {
    const node = document.createElement(name);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function link(title, href, external = false) {
    const a = element("a", title);
    a.href = href;
    if (external) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  const chapterHash = c => "#chapter/" + c.id;
  function updateMap() {
    const c = chapters[current];
    $("stage-before").setAttribute("aria-pressed", before);
    $("stage-after").setAttribute("aria-pressed", !before);
    $("local-map").setAttribute("aria-pressed", !wide);
    $("wide-map").setAttribute("aria-pressed", wide);
    $("region").textContent = wide ? "中国中东部 · 六处案例" : c.region;
    $("stage-text").textContent = before ? c.before : c.after;
    $("stage-heading").textContent = before ? "变化前的地理格局" : "变化后的地理格局";
    const names = (before ? c.beforeLines : c.afterLines).map(l => l.name);
    $("line-key").hidden = !names.length;
    $("other-key").hidden = !wide;
    $("point-key").textContent = wide ? "当前案例" : "相关地点";
    $("official-map-link").hidden = c.id !== "liangzhu" || wide;
    const phase = before ? "变化前" : "变化后";
    $("map-caption").textContent = names.length ? phase + " · " + names.join(" / ") : phase + " · 按今日遗址位置观察山口与低地，早期水道走向尚难复原。";
    window.setAtlasMap(c, wide, before);
  }
  function chooseLens(i) {
    const lens = lenses[i], panel = $("lens-panel");
    Array.from($("lens-menu").children).forEach((button,n) => button.setAttribute("aria-pressed", i === n));
    const links = element("div"); links.className = "links";
    lens.links.forEach(l => links.append(link(l.title,l.href)));
    panel.replaceChildren(element("h3",lens.question), element("p",lens.explanation),links);
  }
  function showOfficialAreas() {
    const detail = element("details"); detail.className = "official";
    detail.append(element("summary","对照良渚四个遗产分区的实际范围"));
    detail.append(element("p","2019 年列入世界遗产名录的四个分区合计 1,433.66 公顷。图中标出各区的代表位置，精确边界可在官方分区图中查看。"));
    const table = element("table");
    const headings = element("tr");
    headings.append(element("th","遗产分区"),element("th","面积（公顷）"));
    table.append(headings);
    for(const [name,ha] of [["瑶山遗址区","66.56"],["谷口高坝区","136.41"],["平原低坝—山前长堤区","349.24"],["城址区","881.45"]]){
      const row=element("tr"); row.append(element("td",name),element("td",ha)); table.append(row);
    }
    detail.append(table,element("p","这些数值记录当代划定的遗产地范围。推算史前蓄水面积还需要同期地形与水位证据。"),link("查看官方分区边界图（PDF）","https://whc.unesco.org/document/176244",true));
    $("scope-detail").append(detail);
  }
  function showChapter(i) {
    if(i===current) return;
    current=i; before=false;
    const c=chapters[i];
    $("time-select").value=c.id;
    Array.from($("time-list").children).forEach((li,n)=>{
      li.classList.toggle("active",n===i);
      if(n===i) li.firstChild.setAttribute("aria-current","step");
      else li.firstChild.removeAttribute("aria-current");
    });
    $("chapter-meta").textContent=c.era+"  /  "+c.date;
    $("chapter-title").textContent=c.title;
    $("count").textContent=String(i+1).padStart(2,"0")+" / "+String(chapters.length).padStart(2,"0");
    $("prev").disabled=i===0; $("next").disabled=i===chapters.length-1;
    $("lead").textContent=c.lead;
    $("effect").textContent=c.effect; $("limits").textContent=c.limits;
    $("chapter-sources").replaceChildren(...c.sources.map(s=>{
      const li=element("li"); li.append(link(s.title,s.url,true)); return li;
    }));
    $("related").replaceChildren(link("回到历史时间线 · "+c.related.title,c.related.href));
    const tags=element("div"); tags.className="theme-tags";
    c.themes.forEach(name=>{
      const index=lenses.findIndex(l=>l.name===name);
      if(index>=0) tags.append(link(name,"#lens/"+(index+1)));
    });
    $("related").append(tags);
    $("scope-detail").replaceChildren();
    if(c.id==="liangzhu") showOfficialAreas();
    $("evidence").open=false;
    document.title=c.title+" · 山河变迁 · 华夏纪事";
    updateMap();
  }
  chapters.forEach((c,i)=>{
    const li=element("li"), a=link("",chapterHash(c));
    a.append(element("small",c.date),element("b",c.title));
    li.append(a); $("time-list").append(li);
    const option=element("option",c.date+" · "+c.title); option.value=c.id; $("time-select").append(option);
  });
  lenses.forEach((l,i)=>{
    const button=element("button",l.name); button.type="button";
    button.addEventListener("click",()=>{location.hash="lens/"+(i+1);}); $("lens-menu").append(button);
  });
  $("time-select").addEventListener("change",e=>location.hash="chapter/"+e.target.value);
  $("prev").addEventListener("click",()=>{if(current>0) location.hash=chapterHash(chapters[current-1]);});
  $("next").addEventListener("click",()=>{if(current<chapters.length-1) location.hash=chapterHash(chapters[current+1]);});
  for(const [id,value] of [["stage-before",true],["stage-after",false]]){
    $(id).addEventListener("click",()=>{before=value;updateMap();});
  }
  for(const [id,value] of [["local-map",false],["wide-map",true]]){
    $(id).addEventListener("click",()=>{wide=value;updateMap();});
  }
  function route() {
    const hash=location.hash, index=chapters.findIndex(c=>chapterHash(c)===hash);
    if(index>=0 || current<0 || !hash) showChapter(Math.max(0,index));
    if(hash.startsWith("#lens/")){
      const n=Number(hash.slice(6))-1;
      if(Number.isInteger(n) && lenses[n]) chooseLens(n);
      $("lenses").scrollIntoView();
    }
  }
  chooseLens(0);
  route();
  window.addEventListener("hashchange",route);
})();
