window.makePreQinVisuals = onLayoutChange => {
  const {diagrams,marks,narrative,references} = window.PRE_QIN_VISUALS;
  const {topics,evidence} = window.PRE_QIN;
  const photos = window.PRE_QIN_MEDIA;
  const $ = id => document.getElementById(id);
  const detail = $("picture-detail");
  const card = $("map-callout");
  const thumb = $("callout-image");
  const thumbMarks = $("callout-marks");
  const introduction = $("callout-intro");
  const hints = $("map-hints");
  const referenceBadge = $("callout-reference");
  const mapFrame = $("map-frame");
  const eraRail = $("map-era");
  const subtitle = $("map-subtitle"), locator = $("locator");
  const obstacles = ["map-compass","map-controls","locator","map-caption","map-subtitle"].map($);
  const byEvent = new Map();
  const failedImages = new Set();
  for (const [id,photo] of Object.entries(photos)) {
    if (!byEvent.has(photo.event)) byEvent.set(photo.event,[]);
    byEvent.get(photo.event).push({...photo,id,type:"photo"});
  }

  let item, possible = [], activeFrame = 0, displayKey, canDock = false;

  const stratigraphy = {
    id:"yuanmou-strata",type:"strata", title:"约 170 万年是怎样估算的", tab:"地层测年", kind:"地层关系图解",
    note:"先找标出的化石层。研究者把这个层位与已知的地磁记录对照，由此估算其年代。图中只表现层位关系，具体年代仍有研究讨论。",
    source:"https://pubmed.ncbi.nlm.nih.gov/18842287/"
  };

  function buildFrames(event) {
    const illustration = {
      id:event.id+"-diagram", type:"diagram", title:event.title, tab:"史事图解", kind:"史事图解",
      note:event.change, nodes:diagrams[event.id], sequence:narrative.has(event.id)
    };
    if (event.id === "yuanmou" && photos["yuanmou-teeth"] && photos["yuanmou-table"]) {
      return [
        {...photos["yuanmou-teeth"],id:"yuanmou-teeth",type:"photo",tab:"门齿特写"},
        {...photos["yuanmou-table"],id:"yuanmou-table",type:"photo",tab:"展柜里的石器",title:"元谋石器模型"},
        stratigraphy
      ];
    }
    const related = byEvent.get(event.id) ?? [];
    const reference = references[event.id];
    if (!reference) return [...related,illustration];
    const source = {...reference,id:event.id+"-reference"};
    return reference.first ? [source,...related,illustration] : [...related,source,illustration];
  }

  function create(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function photoMarks(id) {
    return (marks[id] ?? []).map(([x,y,width,height]) => {
      const mark = create("i",undefined,"photo-mark");
      Object.assign(mark.style,{left:x+"%",top:y+"%",width:width+"%",height:height+"%"});
      return mark;
    });
  }

  function preload(source) {
    if (source) new Image().src = source;
  }

  function refreshFrames() {
    possible = buildFrames(item);
    possible.filter(frame => frame.type === "photo").slice(0,2).forEach(frame => preload(frame.src));
    $("picture-select").replaceChildren(...possible.map((candidate,index) => {
      const tab = create("button",candidate.tab ?? candidate.title);
      tab.type = "button";
      tab.addEventListener("click",() => renderDetail(index));
      return tab;
    }));
  }

  function setSource(current) {
    const credit = $("photo-source"), license = $("photo-license");
    const original = $("photo-original");
    const originalSource = current.original ? current : possible.find(frame => frame.original);
    credit.hidden = !current.source;
    license.hidden = !current.license;
    original.hidden = !originalSource;
    if (originalSource) {
      original.href = originalSource.original;
      original.textContent = originalSource.originalTitle;
    }
    if (current.source) {
      credit.href = current.source;
      credit.textContent = current.sourceTitle ?? (current.citation ? `查阅 · ${current.citation}` : current.author ? `图源 · ${current.author}` : "查看原始研究");
    }
    if (current.license) {
      if (current.terms) license.href = current.terms;
      else license.href = current.source;
      license.textContent = current.license;
    }
  }

  function makeDiagram(current) {
    if (current.type === "reference") {
      const panel = create("div",undefined,"reference-panel");
      const passage = create("strong",current.focus);
      const source = create("p",current.citation,"reference-citation");
      panel.append(passage, source);
      return [panel];
    }
    if (current.type === "strata") {
      const layers = create("div",undefined,"strata");
      for (const [title,desc] of [
        ["较晚堆积","靠近地表"],
        ["门齿发现层","对照地层与地磁记录"],
        ["较早堆积","向下延伸"]
      ]) {
        const layer = create("div",undefined,"stratum");
        layer.append(create("strong",title),create("span",desc));
        layers.append(layer);
      }
      const dating = create("p","约 170 万年前","strata-date");
      return [layers,dating,create("p","层位关系示意","diagram-caption")];
    }
    const diagram = create("ol",undefined,`diagram-nodes${current.sequence ? " is-sequence" : ""}`);
    for (const label of current.nodes) diagram.append(create("li",label));
    return [create("p",item.displayDate,"diagram-date"),diagram];
  }

  function renderDetail(index) {
    const current = possible[index];
    const photo = current.type === "photo";
    const expand = $("photo-expand");
    $("photo-window").hidden = !photo;
    expand.hidden = !photo;
    $("picture-diagram").hidden = photo;
    $("picture-kind").textContent = current.kind;
    $("picture-title").textContent = current.title;
    $("picture-note").textContent = current.note;
    [...$("picture-select").children].forEach((btn,i) => btn.setAttribute("aria-pressed",String(i === index)));
    setSource(current);
    if (!photo) {
      $("picture-diagram").replaceChildren(...makeDiagram(current));
      return;
    }
    expand.href = current.src;
    expand.setAttribute("aria-label",`查看大图 · ${current.title}（在新标签页打开）`);
    $("photo-plate").dataset.format = current.format ?? "";
    $("photo-plate").style.setProperty("--plate-ratio",current.width/current.height);
    $("photo-image").alt = `${current.title} · ${current.kind}`;
    if ($("photo-image").getAttribute("src") !== current.src) $("photo-image").src = current.src;
    $("photo-marks").replaceChildren(...photoMarks(current.id));
  }

  function syncHints() {
    const docked = hints.checked && canDock;
    card.classList.toggle("is-docked",docked);
    mapFrame.classList.toggle("has-evidence-card",docked);
    if (docked) card.style.translate = "";
    if (docked || !hints.checked) card.hidden = !docked;
    introduction.hidden = !docked || !introduction.textContent;
  }

  function updateCard(cue, time, clip) {
    const stage = cue === 0 ? "place" : cue === 2 ? "change" : "evidence";
    const part = stage === "evidence" ? clip?.visualStarts?.findLastIndex(ms => ms <= Math.round(time*1000)) ?? 0 : 0;
    activeFrame = stage === "change" ? possible.length-1 : Math.max(0,part);
    const frame = possible[activeFrame];
    const key = `${item.id}/${cue}/${activeFrame}`;
    if (key === displayKey) return false;
    displayKey = key;
    const place = item.place.split(/[（(·]/)[0].trim();
    const photo = stage === "evidence" && frame.type === "photo" && !failedImages.has(frame.src);
    const reference = stage === "evidence" && frame.type === "reference";
    const title = stage === "place" ? place
      : stage === "change" ? (item.id === "shangshan" ? "栽培与驯化逐步发生" : diagrams[item.id].at(-1))
      : frame.type === "diagram" ? diagrams[item.id][1] : frame.title;
    $("callout-kind").textContent = stage === "place" ? "今地定位"
      : stage === "change" ? "这一站的变化" : frame.type === "diagram" ? evidence[item.proof] : frame.kind;
    $("callout-title").textContent = title;
    $("callout-note").textContent = stage === "place" ? item.displayDate
      : stage === "change" ? place
      : reference ? frame.citation
      : frame.type === "strata" ? "化石层位与地磁记录" : frame.calloutNote ?? place;
    canDock = cue === 1 && photo;
    introduction.textContent = canDock ? frame.calloutIntro ??
      (frame.note?.split(/(?<=[。！？])/u).slice(0,2).join("") ?? "") : "";
    $("callout-thumb").hidden = !photo;
    referenceBadge.hidden = !reference;
    if (reference) referenceBadge.textContent = frame.badge;
    if (photo && thumb.getAttribute("src") !== frame.src) thumb.src = frame.src;
    thumb.style.objectPosition = frame.focus ?? "";
    thumbMarks.hidden = !photo || !marks[frame.id]?.length;
    if (!thumbMarks.hidden) {
      const plane = create("span",undefined,"callout-mark-plane");
      plane.style.setProperty("--photo-ratio",frame.width/frame.height);
      plane.append(...photoMarks(frame.id));
      thumbMarks.replaceChildren(plane);
    }
    card.dataset.stage = stage;
    card.dataset.subject = frame.id;
    card.dataset.format = frame.format ?? "";
    card.style.setProperty("--clue-color",topics[item.topic].color);
    card.setAttribute("aria-label",`查看${title}的图解和资料`);
    syncHints();
    const activeClue = cue === 2 ? 2 : cue === 1 ? (clip?.visualStarts ? activeFrame : 1) : -1;
    [...$("event-clue-list").children].forEach((clue,index) => clue.classList.toggle("is-current",index === activeClue));
    return true;
  }

  function position({id,x,y,width,height,reserved,comparisonBounds}) {
    if (!hints.checked || item?.id !== id) {
      card.hidden = true;
      return null;
    }
    if (canDock) {
      const mapBox = mapFrame.getBoundingClientRect(), cardBox = card.getBoundingClientRect();
      return [cardBox.left-mapBox.left,cardBox.top-mapBox.top,cardBox.right-mapBox.left,cardBox.bottom-mapBox.top];
    }
    if (x < 10 || x > width-10 || y < 10 || y > height-10) {
      card.hidden = true;
      return null;
    }
    card.hidden = false;
    const w = card.offsetWidth, h = card.offsetHeight;
    const pad = 9, span = 21;
    const positions = [
      [x+span,y-h*.72],[x-w-span,y-h*.72],[x-w*.48,y-h-span],
      [x+span,y+15],[x-w-span,y+15],[x-w*.48,y+span],[x-w*.76,y+span],[x-w*.24,y+span]
    ];
    const origin = mapFrame.getBoundingClientRect();
    if (!subtitle.hidden) {
      const above = subtitle.getBoundingClientRect().top-origin.top-h-pad;
      positions.push([x-w/2,above],[width-w-pad,above],[pad,above]);
    }
    const controls = [...obstacles,...eraRail.children].filter(node => !node.hidden).map(node => {
      const bounds = node.getBoundingClientRect();
      return {region:[bounds.left-origin.left-5,bounds.top-origin.top-5,bounds.right-origin.left+5,bounds.bottom-origin.top+5],
        protectsReading:node === subtitle || node === locator};
    });
    const markerBounds = [x-15,y-15,x+15,y+15];
    let best, score = Infinity;
    for (const [left,top] of positions) {
      const l = Math.max(pad,Math.min(width-w-pad,left)), t = Math.max(pad,Math.min(height-h-pad-26,top));
      const overlap = ([a,b,c,d]) => Math.max(0,Math.min(l+w,c)-Math.max(l,a))*Math.max(0,Math.min(t+h,d)-Math.max(t,b));
      const controlOverlap = controls.reduce((sum,{region,protectsReading}) =>
        sum+overlap(region)*(protectsReading ? 12 : 2),0);
      const labelOverlap = reserved.reduce((sum,region) => sum+overlap(region),0);
      const comparisonOverlap = comparisonBounds.reduce((sum,region) => sum+overlap(region),0);
      const cost = Math.abs(l-left)+Math.abs(t-top)+controlOverlap+labelOverlap/2+overlap(markerBounds)*16+comparisonOverlap*3;
      if (cost < score) {
        best = [l,t,l+w,t+h];
        score = cost;
      }
    }
    card.style.translate = `${Math.round(best[0])}px ${Math.round(best[1])}px`;
    return best;
  }

  thumb.addEventListener("error",() => {
    failedImages.add(thumb.getAttribute("src"));
    $("callout-thumb").hidden = true;
    canDock = false;
    syncHints();
    onLayoutChange();
  });
  card.addEventListener("click",() => {
    detail.open = true;
    renderDetail(activeFrame);
    $("picture-detail-summary").scrollIntoView({block:"nearest",behavior:"instant"});
    $("picture-detail-summary").focus({preventScroll:true});
  });
  detail.addEventListener("toggle",() => {
    card.setAttribute("aria-expanded",String(detail.open));
    if (detail.open) renderDetail(activeFrame);
  });

  return {
    position,
    syncHints,
    get activeFrame() { return activeFrame; },
    update(event, cue, time, clip) {
      if (item !== event) {
        detail.open = false;
        item = event;
        refreshFrames();
      }
      return updateCard(cue,time,clip);
    }
  };
};
