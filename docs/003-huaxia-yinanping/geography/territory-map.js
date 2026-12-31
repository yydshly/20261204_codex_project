/* Historical polity polygons and the Natural Earth physical map are both in
   WGS84. The same chapter frame is used for every dated map in that chapter. */
(() => {
  const ns = "http://www.w3.org/2000/svg";
  const baseBounds = [-20, -5, 180, 80];
  const colors = ["#648a65", "#bb8558", "#8b79a2", "#679a9f", "#bdac65", "#c67c76", "#8a9e72", "#ad8097", "#7892b3"];
  const lineKinds={
    rain:{name:"400 毫米等降水量线",color:"#765688",dash:"3 5",date:"1981—2010年平均降水",note:"这条线标出参考时期内年平均降水量约为 400 毫米的位置。"},
    ridge:{name:"山脉走向",color:"#886637",dash:"9 3 2 3",date:"现代地形参照",note:"用山脉走向定位南北交通和通道。"},
    river:{name:"现代河道",color:"#246c96",date:"现代河道参照",note:"采用现代河流中心线定位水系，古代河道须结合当时资料阅读。"},
    canal:{name:"运河节点连线",color:"#157971",dash:"6 4",note:"虚线连接城市和运河节点，供定位水运方向。"},
    boundary:{name:"变化涉及的河段或走廊",color:"#a0532e",dash:"8 4"},
    frontier:{name:"本节关键界线",color:"#7a382c"},
    former:{name:"变化前疆界（虚线）",color:"#68533e",dash:"4 5"},
    modern:{name:"现代中国边界参照线（陆地轮廓）",color:"#456c73",dash:"6 4"},
    territorialSea:{name:"协定领海分界",color:"#854c6a"},
    maritimeRights:{name:"协定专属经济区及大陆架分界",color:"#315e7a",dash:"5 4"},
    move:{name:"政治中心迁移",color:"#913d40",dash:"7 4"},
    line:{name:"地理线索",color:"#345f77"}
  };
  const instances=new WeakMap();
  let nextId=0;

  function createRenderer(svg,legend) {
    let currentChapter, currentMap, legendKey, lastLegendKey, lastSymbolKey, highlighted, animated=false;
    let camera, frame=0, resizeTimer=0, seenWidth=0, seenHeight=0, layers=[];
    let compare=null, decoration=null, onInspect=null, layerSequence=0, picked=null, pinned=false;
    let controlHatchSequence=0;
    let scene=null, hud=null, legendDetails=null, lastLegendDetails=null, modernReference, occupiedControls=[];
    let insetBox, insetConnector, insetGuide, coastRings;
    let viewport,onGuidePosition;
    let cityMarks=[], citySelectionKey;
    const information=new WeakMap();
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowScreen=window.matchMedia("(max-width: 820px)");
    const instanceId=++nextId;
    svg.classList.add("territory-map");
    legend.classList.add("territory-legend");

    function add(parent, type, attrs, text) {
      const node = document.createElementNS(ns, type);
      Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
      if (text !== undefined) node.textContent = text;
      parent.append(node);
      return node;
    }

    const title=add(svg,"title",{id:"territory-map-title-"+instanceId});
    const desc=add(svg,"desc",{id:"territory-map-desc-"+instanceId});
    svg.setAttribute("aria-labelledby",title.id+" "+desc.id);
    svg.setAttribute("role","img");
    const backdrop=add(svg,"rect",{width:"100%",height:"100%",fill:"#eeeadd"});
    const world=add(svg,"g",{class:"territory-camera"});
    const base=add(world,"image",{
      class:"territory-basemap",x:baseBounds[0],y:-baseBounds[3],
      width:baseBounds[2]-baseBounds[0],height:baseBounds[3]-baseBounds[1],
      preserveAspectRatio:"none","aria-hidden":true
    });
    const coast=add(world,"g",{"aria-hidden":true,display:"none"});
    const grid=add(svg,"g",{class:"territory-grid","aria-hidden":true});
    const overlay=add(svg,"g",{class:"territory-overlays"});
    const reference=add(svg,"g",{class:"territory-modern-reference","aria-hidden":true});
    const instruments=add(svg,"g",{class:"territory-instruments","aria-hidden":true});
    const seam=add(svg,"g",{class:"territory-wipe-seam",visibility:"hidden","aria-hidden":true});
    const seamEdge=add(seam,"line",{y1:0,stroke:"#fff8e7","stroke-width":4});
    const seamInk=add(seam,"line",{y1:0,stroke:"#583f32","stroke-width":1.5});
    const inset=add(svg,"g",{class:"territory-inset",display:"none"});
    const plate=add(svg,"g",{});
    const cityAnchors=add(svg,"g",{class:"territory-city-anchors",role:"group","aria-label":"城市锚点",display:"none"});

    function setCityAnchors() {
      const items=scene?.cities?.items || [];
      cityAnchors.setAttribute("display",items.length?"inline":"none");
      if(items.length!==cityMarks.length || items.some((item,index)=>item.id!==cityMarks[index]?.item.id)) {
        cityAnchors.replaceChildren();
        citySelectionKey=undefined;
        cityMarks=items.map(item=>{
          const node=add(cityAnchors,"g",{class:"territory-city-anchor","data-city":item.id,tabindex:0,role:"button","aria-label":item.name});
          function selectCity() { scene?.cities?.onSelect(item.id); }
          node.addEventListener("click",selectCity);
          node.addEventListener("keydown",event=>{
            if(event.key!=="Enter" && event.key!==" ") return;
            event.preventDefault();selectCity();
          });
          add(node,"title",{},item.name);
          const leader=add(node,"path",{class:"territory-city-leader"});
          const hit=add(node,"circle",{class:"territory-city-hit",r:12,fill:"transparent"});
          add(node,"circle",{class:"territory-city-ring",r:8});
          add(node,"circle",{class:"territory-city-dot",r:4});
          const labelHit=add(node,"rect",{fill:"transparent","aria-hidden":true});
          const label=add(node,"text",{},item.name);
          return {item,node,leader,hit,label,labelHit};
        });
      }
      if(!items.length) return;
      const {selectedId,activeKey}=scene.cities;
      const key=selectedId+"/"+activeKey;
      if(key===citySelectionKey) return;
      citySelectionKey=key;
      for(const {item,node} of cityMarks) {
        const selected=item.id===selectedId;
        node.setAttribute("aria-pressed",selected);
        node.querySelector(".territory-city-pulse")?.remove();
        if(selected) node.prepend(add(node,"circle",{class:"territory-city-pulse",r:9}));
      }
    }

    function inspectable(node,info,keyboard=true) {
      if(!onInspect) return;
      information.set(node,info);node.classList.add("territory-inspect-target");
      if(keyboard) {
        node.setAttribute("tabindex","0");node.setAttribute("role","button");
        node.setAttribute("aria-label",[info.title,info.year,info.owner].filter(Boolean).join(" · "));
      }
    }
    const pickTarget=event=>{
      const node=event.target.closest?.(".territory-inspect-target");
      return node?.closest(".territory-stage[aria-hidden=true]")?null:node;
    };
    function clearPick() {
      if(picked) onInspect?.(null);
      picked=null;pinned=false;
    }
    function showPick(node,event,hold=false) {
      if(!onInspect || !node || !information.has(node)) return;
      const rect=node.getBoundingClientRect();
      const isPointer=typeof event.clientX==="number" && (event.type.startsWith("pointer") || event.detail>0);
      picked=node;pinned=hold;
      onInspect({...information.get(node),
        clientX:isPointer?event.clientX:rect.left+rect.width/2,
        clientY:isPointer?event.clientY:rect.top+rect.height/2});
    }
    svg.addEventListener("pointerover",e=>{
      const node=pickTarget(e);
      if(e.pointerType==="mouse" && node && node!==picked) showPick(node,e);
    });
    svg.addEventListener("pointerout",e=>{
      if(!pinned && picked && e.pointerType==="mouse" && !picked.contains(e.relatedTarget)) clearPick();
    });
    svg.addEventListener("click",e=>{const node=pickTarget(e);if(node) showPick(node,e,true);else clearPick();});
    svg.addEventListener("focusin",e=>showPick(pickTarget(e),e));
    svg.addEventListener("focusout",e=>{if(!pinned && picked && !picked.contains(e.relatedTarget)) clearPick();});
    svg.addEventListener("keydown",e=>{
      if(e.key==="Escape") {clearPick();return;}
      const focusedRange=e.target.closest?.(".territory-neighbor-outline");
      if(focusedRange && ["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) {
        const ranges=[...focusedRange.closest(".territory-stage").querySelectorAll(".territory-neighbor-outline.territory-inspect-target")]
          .filter(range=>range.closest('[visibility="hidden"]')===null);
        const index=ranges.indexOf(focusedRange);
        const next=e.key==="Home"?0:e.key==="End"?ranges.length-1:
          Math.min(ranges.length-1,Math.max(0,index+(e.key==="ArrowRight"?1:-1)));
        e.preventDefault();
        if(ranges[next]) {
          focusedRange.setAttribute("tabindex","-1");
          ranges[next].setAttribute("tabindex","0");
          ranges[next].focus({preventScroll:true});
        }
        return;
      }
      if((e.key==="Enter" || e.key===" ") && pickTarget(e)) {
        e.preventDefault();showPick(pickTarget(e),e,true);
      }
    });

    function projection(centreLon,centreLat,xScale,yScale,width,height) {
      const tx=width/2-centreLon*xScale,ty=height/2+centreLat*yScale;
      return {centreLon,centreLat,xScale,yScale,tx,ty,width,height,
        xy:([lon,lat])=>[tx+lon*xScale,ty-lat*yScale],
        extent:[centreLon-width/(2*xScale),centreLat-height/(2*yScale),
                centreLon+width/(2*xScale),centreLat+height/(2*yScale)],
        kmPerPixel:111.195/yScale
      };
    }

    function makeProjection(bounds, width, height, margin=width < 500 ? 10 : 16) {
      const [west, south, east, north] = bounds;
      const centreLon = (west + east) / 2, centreLat = (north + south) / 2;
      const cos = Math.cos(centreLat * Math.PI / 180);
      const yScale = Math.min((width - 2 * margin) / ((east - west) * cos), (height - 2 * margin) / (north - south));
      return projection(centreLon,centreLat,yScale*cos,yScale,width,height);
    }

    function stageProjection(width,height) {
      const base=makeProjection(currentChapter.bounds,width,height);
      if(!viewport || viewport.factor===1) return base;
      const xScale=base.xScale*viewport.factor,yScale=base.yScale*viewport.factor;
      return projection(base.centreLon-viewport.x*width/xScale,base.centreLat+viewport.y*height/yScale,
        xScale,yScale,width,height);
    }

    function niceInterval(value) {
      const decade = 10 ** Math.floor(Math.log10(value));
      const steps = [1, 2, 5, 10].map(step => step * decade);
      return steps.reduce((best, step) => Math.abs(step - value) < Math.abs(best - value) ? step : best);
    }

    const coastBounds=[109,19,118,26];

    function drawCoast(tile) {
      const [west,south,east,north]=coastBounds;
      if(!window.GEO_BASE?.land) return;
      add(tile,"rect",{x:west,y:-north,width:east-west,height:north-south,fill:"#b7cdc9"});
      if(!coastRings) coastRings=window.GEO_BASE.land.flatMap(ring=>{
        const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
        return Math.max(...xs)<west || Math.min(...xs)>east || Math.max(...ys)<south || Math.min(...ys)>north ? [] :
          [ring.map(([x,y],i)=>(i?"L":"M")+x+","+(-y)).join("")+"Z"];
      });
      for(const d of coastRings) {
        add(tile,"path",{d,fill:"#e6e3ce",stroke:"#889d8d","stroke-width":.65,"vector-effect":"non-scaling-stroke"});
      }
    }

    // The detailed estuary patch uses the same projected land geometry as the inset.
    function prepareCoast() {
      if(coast.childElementCount || !window.GEO_BASE) return;
      const [west,south,east,north]=coastBounds;
      const tile=add(coast,"svg",{x:west,y:-north,width:east-west,height:north-south,
        viewBox:[west,-north,east-west,north-south].join(" "),overflow:"hidden"});
      drawCoast(tile);
    }

    function measureInset(proj) {
      const {width,height}=proj;
      const config=scene?.inset;
      if(viewport?.factor>1 || !config?.bounds || !validPoint(config.anchor) || width<230 || height<100) return null;
      const compact=width<500;
      const padding=compact?9:14;
      let wide=Math.round(Math.min(compact?156:264,width*(compact?.43:.32)));
      if(compact && config.guide) wide=Math.min(wide,146);
      if(compact && (height>=150 || scene?.cities) && currentChapter.id==="hong-kong-macao") {
        const [taiwanEast]=proj.xy([122.3,0]);
        const offTaiwan=width-padding-Math.ceil(taiwanEast)-6;
        if(offTaiwan>=110) wide=Math.min(wide,offTaiwan);
      }
      const compactHeight=config.guide?103:111;
      const high=Math.round(Math.min(compact?compactHeight:168,Math.max(64,height*(compact?.57:.48)),height-20));
      return { x:width-wide-padding, y:height-high-padding-5, width:wide, height:high, header:compact?21:25 };
    }

    function fitEraOverlay(mapRect) {
      const rail=scene?.eraRail;
      if(!rail?.getClientRects().length) return;
      rail.classList.remove("is-compact");
      if(rail.scrollHeight>rail.clientHeight+1) rail.classList.add("is-compact");
      if(!insetBox) return;
      const box=rail.getBoundingClientRect();
      const insetTop=mapRect.top+insetBox.y;
      if(box.bottom>insetTop-5 && box.top<insetTop+insetBox.height+5) {
        const left=box.left-mapRect.left;
        insetBox.x=Math.max(8,Math.min(insetBox.x,left-insetBox.width-8));
      }
    }

    function drawInset(stages) {
      inset.replaceChildren();insetConnector=null;insetGuide=null;
      inset.setAttribute("display",insetBox?"inline":"none");
      if(!insetBox) return;
      const {x,y,width,height,header}=insetBox;
      const config=scene.inset;
      const {map,shown}=stages.at(-1);
      const focus=shown.filter(polity=>config.polityIds ? config.polityIds.includes(polity.id) : !polity.shapeYear || polity.shapeYear===map.year);
      const date=map.label.split("·")[0].trim();
      const label=config.label || "局部放大";
      inset.setAttribute("role","group");
      inset.setAttribute("aria-label",label+" · "+date);
      insetConnector=add(inset,"g",{class:"territory-inset-connector","aria-hidden":true});
      add(insetConnector,"path",{class:"territory-inset-lead-halo"});
      add(insetConnector,"path",{class:"territory-inset-lead"});
      add(insetConnector,"circle",{class:"territory-inset-map-anchor",r:8});
      const card=add(inset,"g",{transform:`translate(${x} ${y})`});
      add(card,"rect",{class:"territory-inset-frame",x:0,y:0,width,height,rx:6});
      add(card,"text",{class:"territory-inset-title",x:9,y:header-7},label);
      add(card,"text",{class:"territory-inset-date",x:width-8,y:header-7,"text-anchor":"end"},date);
      const panel=add(card,"svg",{x:2,y:header,width:width-4,height:height-header-2,overflow:"hidden"});
      if(config.guide && scene.guide) {
        insetGuide={render:drawDetails,index:-1};
        positionInsetGuide();
      } else {
        drawDetails();
      }

      function drawDetails(frame) {
        panel.replaceChildren();
        const bounds=frame?.insetBounds || config.bounds;
        const basis=makeProjection(bounds,width-4,height-header-2,5);
        const world=add(panel,"g",{transform:`matrix(${basis.xScale} 0 0 ${basis.yScale} ${basis.tx} ${basis.ty})`});
        add(world,"image",{href:(currentChapter.assetBase || "")+"territory-asia.webp",x:baseBounds[0],y:-baseBounds[3],
          width:baseBounds[2]-baseBounds[0],height:baseBounds[3]-baseBounds[1],preserveAspectRatio:"none","aria-hidden":true});
        if(bounds[0]>=coastBounds[0] && bounds[1]>=coastBounds[1] && bounds[2]<=coastBounds[2] && bounds[3]<=coastBounds[3]) drawCoast(world);
        for(const polity of focus) drawShape(panel,polity,basis,map);
        if(config.showChanges && decoration?.areas?.length) {
          const defs=add(panel,"defs",{});
          const changes=add(panel,"g",{"pointer-events":"none","aria-hidden":"true"});
          drawChangeAreas(changes,defs,basis,`${instanceId}-inset`);
        }
        const territories=add(panel,"g",{});
        const labels=add(panel,"g",{class:"territory-labels"});
        if(frame) {
          drawControlZones(territories,labels,map,basis,[]);
          const defs=add(panel,"defs",{});
          drawGuideCue(labels,defs,basis,`${instanceId}-inset`,[],true);
        } else {
          drawPlaces(labels,map,focus,basis,[],basis.width,basis.height,false,map.places || []);
          if(scene.guide) {
            const mark=add(panel,"g",{class:"territory-guide-cue","aria-hidden":"true"});
            add(mark,"circle",{r:7,class:"territory-guide-ring"});
            add(mark,"circle",{r:3,class:"territory-guide-dot"});
            insetGuide={mark,basis};
            positionInsetGuide();
          }
        }
      }
    }

    function positionInsetGuide() {
      if(!insetGuide) return;
      const {frameIndex,frames}=scene.guide;
      if(insetGuide.render) {
        if(insetGuide.index===frameIndex) return;
        insetGuide.index=frameIndex;
        insetGuide.render(frames[frameIndex]);
        return;
      }
      const {mark,basis}=insetGuide;
      const [x,y]=basis.xy(frames[frameIndex].at);
      const inside=x>=0 && x<=basis.width && y>=0 && y<=basis.height;
      mark.setAttribute("display",inside?"inline":"none");
      mark.setAttribute("transform",`translate(${x} ${y})`);
    }

    function positionInset(proj) {
      if(!insetConnector || !insetBox) return;
      const {x,y,width,height}=insetBox;
      const [ax,ay]=proj.xy(scene.inset.anchor);
      const [ex,ey]=ax<x?[x,y+Math.min(height-16,Math.max(16,ay-y))]:[x+Math.min(width-16,Math.max(16,ax-x)),y];
      const elbowX=ax<x?x-14:ex,elbowY=ax<x?ey:y-12;
      const route=`M${ax} ${ay} L${elbowX} ${elbowY} L${ex} ${ey}`;
      for(const path of insetConnector.querySelectorAll("path")) path.setAttribute("d",route);
      const anchor=insetConnector.querySelector("circle");
      anchor.setAttribute("cx",ax);anchor.setAttribute("cy",ay);
    }

    function drawGrid(proj, width, height) {
      grid.replaceChildren();
      const [west,south,east,north] = proj.extent;
      const step = niceInterval((east-west) * (width < 500 ? 100 : 150) / width);
      const decimals = Math.max(0,-Math.floor(Math.log10(step)));
      for(let lon=Math.ceil(Math.max(-180,west)/step)*step;lon<Math.min(180,east);lon+=step) {
        const [gx] = proj.xy([lon,0]);
        const meridian=Math.abs(lon).toFixed(decimals)+(lon<0?"°W":"°E");
        add(grid,"path",{d:`M${gx} 0v${height}`});
        if(scene) {
          const eastLimit=insetBox?.x ?? width-35;
          if(gx>88 && gx<eastLimit-18) {
            add(grid,"text",{class:"territory-longitude",x:gx,y:height-8,"text-anchor":"middle"},meridian);
          }
        } else if(gx>32 && gx<width-44) add(grid,"text",{x:gx+3,y:12},meridian);
      }
      for(let lat=Math.ceil(Math.max(-90,south)/step)*step;lat<Math.min(90,north);lat+=step) {
        const [,gy] = proj.xy([0,lat]);
        add(grid,"path",{d:`M0 ${gy}h${width}`});
        if(gy>55 && gy<height-36) add(grid,"text",{x:4,y:gy-3},Math.abs(lat).toFixed(decimals)+(lat<0?"°S":"°N"));
      }
    }

    function scaleBar(proj,height,width) {
      const distance = niceInterval((width<500?52:74)*proj.kmPerPixel);
      const length = distance/proj.kmPerPixel;
      instruments.replaceChildren();
      const scale = add(instruments,"g",{class:"territory-scale",transform:`translate(13 ${height-12})`,"aria-hidden":true});
      add(scale,"rect",{x:-4,y:-19,width:Math.max(50,length+9),height:24,rx:2});
      add(scale,"path",{d:`M0 -4v4h${length}v-4`,fill:"none"});
      add(scale,"text",{x:0,y:-6},distance+" km");
      const nx=insetBox?insetBox.x-15:width-17;
      const north = add(instruments,"g",{class:"territory-north",transform:scene?`translate(${nx} ${height-39})`:"translate(16 26)","aria-hidden":true});
      if(scene) add(north,"rect",{x:-11,y:-12,width:22,height:34,rx:3});
      add(north,"text",{x:0,y:0,"text-anchor":"middle"},"N");
      add(north,"path",{d:"M0 4 L-4 19 L0 16 L4 19 Z"});
    }

    function resolvePolities(map) {
      const allIds = [...new Set(currentChapter.maps.flatMap(m=>(m.polities || []).map(p=>p.id)))];
      const polities=map.polities || [];
      const atlas=window.TERRITORY_NEIGHBOR_ATLAS;
      const atlasFeatures=map.useContextShapes ? atlas.slices[map.contextYear ?? map.year].map(index=>atlas.features[index]) : undefined;
      return polities.map(p=>{
        const color=scene?.palette?.[p.colorId || p.id] || p.color || colors[Math.max(0,allIds.indexOf(p.id))%colors.length];
        const legendPolity=polities.find(item=>item.id===p.legendId) || p;
        return {...p,color,key:[legendPolity.id,legendPolity.name,color].join("|"),legendHidden:legendPolity!==p,
          features:(atlasFeatures ?? window.TERRITORY_SHAPES?.[p.shapeYear || map.year] ?? []).filter(f=>f.id===p.id)};
      });
    }

    function edgeColor(fill) {
      if(!/^#[0-9a-f]{6}$/i.test(fill)) return fill;
      return "#"+(fill.slice(1).match(/../g) || []).map(n=>Math.round(Number.parseInt(n,16)*.64).toString(16).padStart(2,"0")).join("");
    }

    const baseName=name=>(name || "").split(/[（(]/)[0].trim();
    const fullScale=()=>scene?.fullMap && !(viewport?.factor >= 2);
    const compactOverview=()=>scene?.fullMap && !scene.guide && !scene.cities &&
      narrowScreen.matches && (viewport?.factor ?? 1)<1.5;
    const visibleAtScale=item=>fullScale() ? !item.detailOnly && !(item.mobileDetailOnly && svg.clientWidth<440) : !item.fullOnly;
    const labelAtScale=(item,label)=>fullScale() ? (svg.clientWidth<440 ? item.compactLabel : undefined) ?? item.fullLabel ?? label : label;
    const neighborPalette=["#889999","#a19a7c","#94a389","#9e92a1","#a99786","#8b9ca9"];

    function neighborYear(map) {
      if(map.year==="contemporary") return map.year;
      return String(map.contextYear ?? map.year).match(/^-?\d+/)?.[0] ||
        map.label?.match(/^(\d{4})年/)?.[1];
    }

    function neighborInfo(feature,year) {
      const modern=year==="contemporary";
      return {
        title:feature.label || feature.id,
        year:modern?"当代":year.startsWith("-")?"前"+year.slice(1)+"年图":year+"年图",
        kind:feature.contextKind || (modern?"周边实际行政范围":"同期控制范围"),
        note:feature.note || (modern ? "据 Natural Earth 实际行政制图单元概化。" :
          "据 Cliopatria 同年资料绘制，范围经过概化。")
      };
    }

    // Cliopatria 的美国条目合绘了属地、占领区和跨年残留面。只选取完整轮廓，
    // 不裁切边界。已有本地年图的日本、韩国、越南等地不再叠加旧占领色。
    function regionalContext(feature,year) {
      if(year==="1946" && feature.id==="Union of Soviet Socialist Republics") {
        return [{...feature,label:"苏联（含驻军区）",contextKind:"战后驻军参照",
          note:"年图将苏联本土和部分驻军区合绘。东北的苏军驻留未改变中国主权。苏军分批撤出后，沈阳、哈尔滨分别接管，旅顺另按基地协定驻军。"}];
      }
      if(year==="1955" && feature.id==="French Indochina") {
        return [{...feature,label:"印度支那（原法属）",contextKind:"地理参照",rings:feature.rings.filter(ring=>ring.every(([x])=>x>100)),
          note:"此处合绘越南、老挝和柬埔寨，仅示地理范围。1954年日内瓦会议后，越南暂时分区，三地已各有政府。"}];
      }
      if(feature.id!=="United States of America" && !(feature.id==="Japan" && year==="1955")) return [feature];
      const within=(west,south,east,north)=>ring=>ring.every(([x,y])=>x>=west && x<=east && y>=south && y<=north);
      const ryukyu=within(123,24,130,year==="1955"?27:29);
      if(feature.id==="Japan" && year==="1955") {
        // 此年例中部分美管岛屿也列在日本条目里。奄美群岛已交还，保留日本色。
        return [{...feature,rings:feature.rings.filter(ring=>!ryukyu(ring))}];
      }
      const regions=[];
      const part=(id,label,select,note,anchor)=>{
        const rings=feature.rings.filter(select);
        if(rings.length) regions.push({id,label,rings,note,anchor});
      };
      part("Aleutians","阿留申群岛（美国）",within(170,50,180,55));
      part("Guam","关岛（美属）",within(144,13,146,14));
      if(year>=1900 && year<=1946) {
        const label=year<1935?"菲律宾（美治）":year<1946?"菲律宾（美属自治邦）":"菲律宾";
        part("Philippines",label,within(116,4,127,21),year==="1900"?
          "美菲战争仍在进行，群岛的概略轮廓不表示美军已控制全境。":
          "菲律宾于1935年成立自治邦，1946年7月4日独立。",[120.735,15.49]);
      }
      if(year>=1946 && year<=1950) {
        part("Japan","日本（盟军占领）",within(128,30,146,46),
          "1945年日本投降后，由美国主导的盟军占领日本，至1952年结束。",[138.373,36.32]);
        if(year==="1946") part("Southern Korea","朝鲜半岛南部（美军管治）",
          ring=>within(124,33,130,39)(ring) && ring.some(([x])=>x<128),"战后美军在三八线以南受降并实施军政管治。");
      }
      if(year>=1945 && year<=1955) part("Ryukyu","琉球诸岛（美军管治）",ryukyu,
        "冲绳等岛屿在战后一段时期由美国管治，行政权于1972年交还日本。");
      return regions;
    }

    function neighboringContext(map,polities) {
      if(scene?.showNeighbors===false) return {outlines:[],points:[]};
      const authored=(map.neighbors || scene?.neighbors || []).filter(visibleAtScale);
      if(!scene?.showNeighbors || map.image) return {outlines:[],points:compactOverview()?[]:authored};
      const year=neighborYear(map);
      const plotted=new Set(polities.map(polity=>polity.id));
      if(plotted.has("Japan outside mainland and Taiwan")) plotted.add("Empire of Japan");
      for(const id of map.contextExclude || []) plotted.add(id);
      const atlas=window.TERRITORY_NEIGHBOR_ATLAS;
      const samples=(atlas?.slices[year] || []).map(index=>atlas.features[index])
        .filter(feature=>!plotted.has(feature.id)).flatMap(feature=>regionalContext(feature,year));
      const background=polities.filter(polity=>polity.contextOnly).flatMap(polity=>polity.features.map(feature=>({
        ...feature,label:polity.name,note:polity.note
      })));
      const outlines=[...samples,...background].map(feature=>({
        ...feature,info:neighborInfo(feature,year || String(map.year))
      }));
      const local=year>=1946 && year<=1950 ? authored.map(neighbor=>{
        if(neighbor.name!=="日本" && neighbor.name!=="苏联") return neighbor;
        const range=samples.find(feature=>feature.note && baseName(feature.label)===neighbor.name);
        return range?{...neighbor,name:range.label,note:range.note}:neighbor;
      }):authored;
      const points=compactOverview()?local.filter(neighbor=>neighbor.capital ||
        (!neighbor.site && outlines.some(feature=>neighbor.rangeIds?.includes(feature.id) ||
          baseName(feature.label)===baseName(neighbor.name)))):local;
      const named=new Set(points.map(point=>baseName(point.name)));
      const namedRanges=new Set(points.flatMap(point=>point.rangeIds || []));
      const additional=outlines.filter(feature=>feature.label && feature.anchor &&
        !named.has(baseName(feature.label)) && !namedRanges.has(feature.id)).map(({id,label,anchor:[lon,lat],info})=>({
        name:label,lon,lat,rangeIds:[id],keepNearAnchor:true,reference:true,info
      }));
      return {outlines,points:[...points,...additional]};
    }

    function drawNeighborRange(parent,feature,basis) {
      if(feature.bounds) {
        const [west,south,east,north]=basis.extent;
        const [left,bottom,right,top]=feature.bounds;
        if(right<west || left>east || top<south || bottom>north) return;
      }
      const d=feature.rings.map(ring=>routePath(ring,basis,true)).join("");
      if(!d) return;
      const index=[...feature.id].reduce((sum,char)=>(sum*31+char.charCodeAt(0))%neighborPalette.length,0);
      const node=add(parent,"path",{class:"territory-neighbor-outline","data-neighbor":feature.id,
        d,fill:neighborPalette[index],"fill-rule":"evenodd"});
      add(node,"title",{},feature.info.title);
      inspectable(node,feature.info);
      if(onInspect) node.setAttribute("tabindex","-1");
      return node;
    }

    function constrainNeighborLabels(neighbors, ranges, primary) {
      const contains=(paths,point)=>paths.some(path=>path.isPointInFill(point));
      return neighbors.map(neighbor=>{
        if(neighbor.site) return neighbor;
        const ids=new Set(neighbor.rangeIds || []);
        for(const {feature} of ranges) {
          if(baseName(feature.label)===baseName(neighbor.name)) ids.add(feature.id);
        }
        const own=ranges.filter(({feature,path})=>path && ids.has(feature.id)).map(({path})=>path);
        own.push(...primary.filter(path=>ids.has(path.parentElement.dataset.polity)));
        const other=primary.filter(path=>!ids.has(path.parentElement.dataset.polity));
        return { ...neighbor,
          labelFits: (x,y) => {
            const point=new DOMPoint(x,y);
            return (!own.length || contains(own,point)) && !contains(other,point);
          }
        };
      });
    }

    function polityInfo(polity,map) {
      const names=[baseName(polity.name),baseName(polity.shortName)].filter(Boolean);
      const neighbor=map.neighbors?.find(place=>names.includes(baseName(place.name)));
      return {title:polity.name,year:map.label,owner:polity.name,note:polity.note || neighbor?.note || map.description,kind:"政权范围"};
    }

    function drawShape(parent,polity,proj,map) {
      const rings = polity.features.flatMap(f=>f.rings.map(ring=>ring.map(proj.xy)));
      if (!rings.length) return null;
      const node = add(parent,"g",{class:"territory-shape","data-polity":polity.id,"data-legend-key":polity.key});
      const primary=(map.coreIds || scene?.coreIds)?.includes(polity.id);
      if(scene) node.classList.toggle("territory-core-polity",primary ?? true);
      if(polity.guideReference) node.classList.add("territory-guide-reference-shape");
      const stroke=scene?edgeColor(polity.color):polity.color;
      // A single compound path per feature preserves islands and interior holes.
      let ringIndex = 0;
      for (const f of polity.features) {
        const subpaths = f.rings.map(()=>{
          const projected = rings[ringIndex++];
          return projected.map(([x,y],i)=>(i?"L":"M")+x.toFixed(1)+","+y.toFixed(1)).join("")+"Z";
        });
        add(node,"path",{d:subpaths.join(""),fill:polity.color,stroke,"fill-rule":"evenodd"});
      }
      add(node,"title",{},polity.name+" · "+map.label);
      inspectable(node,polityInfo(polity,map));
      return {polity,rings};
    }

    function overlap(a,b) {
      return Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0])) *
             Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
    }
    function textWidth(text,fs) {
      return [...text].reduce((total,c)=>total+(c.charCodeAt(0)>255?fs:fs*.59),0);
    }
    function available(box,used,width,height) {
      return box[0]>2 && box[1]>15 && box[2]<width-2 && box[3]<height-2 && used.every(other=>!overlap(box,other));
    }

    function preferredOffsets(offsets,side,font) {
      if(!side) return offsets;
      const matches=([x,y])=>({north:y<0,south:y>=font,east:x>0,west:x<0})[side];
      return [...offsets.filter(matches),...offsets.filter(offset=>!matches(offset))];
    }

    function labelObstacles(width,height) {
      const nx=insetBox?insetBox.x-15:width-17;
      return [...(scene ? [[nx-14,height-54,nx+14,height-12],[0,height-18,width,height]] : [[0,0,36,54]]),
        [0,height-36,95,height],...occupiedControls];
    }

    function layoutCityAnchors(basis) {
      if(!cityMarks.length) return [];
      const {width,height}=basis;
      const font=width<500?11:13;
      const blocked=labelObstacles(width,height);
      const points=cityMarks.map(({item})=>basis.xy(item.coordinates));
      const reserved=points.map(([x,y])=>[x-6,y-6,x+6,y+6]);
      const used=[...blocked,...reserved];
      for(const [index,{item,label,leader,hit,labelHit}] of cityMarks.entries()) {
        const [x,y]=points[index];
        const distance=Math.min(...points.map(([otherX,otherY],i)=>i===index?Infinity:Math.hypot(otherX-x,otherY-y)));
        hit.setAttribute("r",Math.max(1.5,Math.min(12,distance/2-1)));
        const w=textWidth(item.name,font)*1.06;
        const offsets=[[8,4],[-w-8,4],[-w/2,-9],[-w/2,font+8],[9,-9],[-w-9,-9]];
        for(const gap of [14,23,35,51,70]) {
          offsets.push([gap,4],[-w-gap,4],[gap,-gap],[-w-gap,-gap],[gap,gap],[-w-gap,gap],[-w/2,-gap],[-w/2,gap]);
        }
        if(height<175) {
          for(const row of [height*.53,height*.72,height*.37,height*.81]) {
            for(const gap of [0,22,45,69,91,117]) offsets.push([gap-w/2,row-y],[-gap-w/2,row-y]);
            for(const column of [7,35,63,91,119,147]) offsets.push([column-x,row-y],[width-column-w-x,row-y]);
          }
        }
        const candidate=offsets.map(([dx,dy])=>({dx,dy,box:[x+dx-2,y+dy-font-3,x+dx+w+2,y+dy+5]}))
          .find(({box})=>available(box,used,width,height));
        label.setAttribute("visibility",candidate?"visible":"hidden");
        labelHit.setAttribute("visibility",candidate?"visible":"hidden");
        leader.removeAttribute("d");
        if(!candidate) continue;
        const {dx,dy,box}=candidate;
        label.setAttribute("x",dx);label.setAttribute("y",dy);label.setAttribute("font-size",font);
        labelHit.setAttribute("x",dx-2);labelHit.setAttribute("y",dy-font-3);
        labelHit.setAttribute("width",w+4);labelHit.setAttribute("height",font+8);
        const endX=Math.max(dx,Math.min(dx+w,0)),endY=dy-font/2;
        if(Math.hypot(endX,endY)>19) {
          leader.setAttribute("d",`M0 0L${endX} ${endY}`);
        }
        used.push(box);reserved.push(box);
      }
      return reserved;
    }

    function positionCityAnchors(proj) {
      for(const {item,node} of cityMarks) {
        const [x,y]=proj.xy(item.coordinates);
        node.setAttribute("transform",`translate(${x} ${y})`);
      }
    }

    function mapOwner(place,polities) {
      if(typeof place.owner==="string" || place.owner===null) return place.owner || "";
      const [lon,lat]=[place.lon,place.lat];
      const matches=polities.filter(p=>p.features.some(f=>{
        let inside=false;
        for(const ring of f.rings) for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
          const [x,y]=ring[i],[x0,y0]=ring[j];
          if((y>lat)!==(y0>lat) && lon<(x0-x)*(lat-y)/(y0-y)+x) inside=!inside;
        }
        return inside;
      }));
      return matches.length===1?matches[0].name+"（据本年图层）":"";
    }
    function samePlace(place,item) {
      if(!validPoint(item.coordinates)) return false;
      const label=(item.shortLabel || item.name || item.label || "").split(/[，；（(]/)[0];
      const name=place.name.split(/[，；（(]/)[0];
      return label.length>1 && name.length>1 && (label.includes(name) || name.includes(label)) &&
        Math.hypot(item.coordinates[0]-place.lon,item.coordinates[1]-place.lat)<.075;
    }

    function drawPlaces(group,map,polities,proj,used,width,height,hideNames=false,places=(map.places || []).filter(visibleAtScale)) {
      const font = width<500 ? 11 : 13;
      const spread=map.spreadPlaceLabels && (!scene?.fullMap || height<175);
      const marks = places.map(p=>({p,xy:proj.xy([p.lon,p.lat])})).filter(({xy:[x,y]})=>x>2 && x<width-2 && y>2 && y<height-2);
      for(const m of marks) {
        const {p,xy:[x,y]}=m;
        const pin=add(group,"g",{});
        if(onInspect) {
          const event=(!compare || map===compare.afterMap) && decoration?.points?.find(item=>samePlace(p,item));
          const owner=map.incomplete && p.owner===undefined?"":mapOwner(p,polities);
          m.info={title:p.name,year:map.label,owner:owner || event?.owner,note:p.note || event?.note || event?.label || p.group || "",kind:"地点"};
          inspectable(pin,m.info);
          add(pin,"circle",{cx:x,cy:y,r:9,fill:"transparent"});
        }
        const dot=add(pin,"circle",{cx:x,cy:y,r:p.group?5:3,class:"territory-place-dot"});
        if(p.color) dot.style.fill=p.color;
        if(p.group) add(dot,"title",{},p.group+" · "+p.name);
        used.push([x-4,y-4,x+4,y+4]);
      }
      for(const {p,xy:[x,y],info} of marks) {
        if(hideNames || scene?.guide?.frames.some(frame=>frame.label===p.name &&
          Math.hypot(frame.at[0]-p.lon,frame.at[1]-p.lat)<.12)) continue;
        const w=textWidth(p.name,font);
        const linan=currentChapter.id==="song-jin" && p.name.includes("临安");
        const near=[[7,4],[-w-7,4],[-w/2,-8],[-w/2,font+7],[7,-7],[-w-7,-7]];
        if(spread) {
          for(const d of [20,33,48]) near.push([d,-d],[-w-d,-d],[d,d],[-w-d,d],[-w/2,-d],[-w/2,font+d]);
        }
        const offsets=linan?[[10,font+6],[11,7],[-w-9,font+6],[8,-11],[-w-10,-8],[-w/2,-10]]:
          preferredOffsets(near,p.labelSide,font);
        let best,smallest=Infinity;
        for(const [dx,dy] of offsets) {
          const lx=Math.max(3,Math.min(width-w-3,x+dx)),ly=Math.max(font+15,Math.min(height-4,y+dy));
          const box=spread?[lx-3,ly-font-4,lx+w+3,ly+6]:[lx-1,ly-font,lx+w+1,ly+3];
          const score=used.reduce((sum,other)=>sum+overlap(box,other),0);
          if(score<smallest) {best={x:lx,y:ly,box};smallest=score;}
          if(!score) break;
        }
        if(compactOverview() && smallest>0) continue;
        const textEdge=spread?Math.max(best.x,Math.min(best.x+w,x)):best.x;
        if((linan || spread) && Math.hypot(textEdge-x,best.y-y)>13) {
          add(group,"path",{class:"territory-label-leader",d:`M${x} ${y}L${textEdge} ${best.y-font*.45}`});
        }
        const text=add(group,"text",{x:best.x,y:best.y,class:"territory-place-name","font-size":font},p.name);
        if(info) inspectable(text,info,false);
        used.push(best.box);
      }
    }

    // Find label positions inside the polygon, including concave outlines, by
    // measuring the horizontal spans of the visible shape at successive heights.
    function interiorSlots(rings,width,height) {
      const result=[];
      const step=height<350?7:9;
      for(let y=24;y<height-8;y+=step) {
        const hits=[];
        for(const ring of rings) {
          for(let i=0,j=ring.length-1;i<ring.length;j=i++) {
            const [x1,y1]=ring[j],[x2,y2]=ring[i];
            if((y1>y)!==(y2>y)) hits.push(x1+(y-y1)*(x2-x1)/(y2-y1));
          }
        }
        hits.sort((a,b)=>a-b);
        for(let i=1;i<hits.length;i+=2) {
          const left=Math.max(3,hits[i-1]),right=Math.min(width-3,hits[i]);
          if(right>left) result.push({x:(left+right)/2,y,left,right});
        }
      }
      return result.sort((a,b)=>(b.right-b.left)-(a.right-a.left));
    }

    function polityLabels(group,shapes,proj,used,width,height,map) {
      const font=width<600?14:17;
      for(const {polity,rings} of shapes) {
        if(polity.hideLabel || (polity.hideFullLabel && (fullScale() || scene?.cities))) continue;
        const name=labelAtScale(polity,polity.shortName || polity.name),w=textWidth(name,font);
        const info=polityInfo(polity,map);
        const taiwan=fullScale() && name==="台湾、澎湖" &&
          ((currentChapter.id==="hong-kong-macao" && polity.shapeYear==="2000") ||
            (currentChapter.id==="modern-sovereign-china" && map.year==="contemporary"));
        if(taiwan && placeTaiwanLabel(group,proj,used,font,name,info,polity)) continue;
        const slots=interiorSlots(rings,width,height);
        const preferred=polity.anchor || polity.features[0].anchor;
        let screenAnchor;
        if(preferred) {
          const [x,y]=proj.xy(preferred);
          const row=slots.find(s=>Math.abs(s.y-y)<6 && x-w/2>=s.left && x+w/2<=s.right);
          if(row) slots.unshift({...row,x,y});
          // A narrow polygon can lie between sampled rows on the mobile map.
          if(x>2 && x<width-2 && y>2 && y<height-2) screenAnchor={x,y};
        }
        let labelled=false;
        for(const pos of slots) {
          if(pos.right-pos.left<w+3) continue;
          const box=[pos.x-w/2-2,pos.y-font/2-2,pos.x+w/2+2,pos.y+font/2+2];
          if(!available(box,used,width,height)) continue;
          const text=add(group,"text",{x:pos.x,y:pos.y+font*.35,class:"territory-polity-name","font-size":font,"text-anchor":"middle","data-polity":polity.id,"data-legend-key":polity.key},name);
          inspectable(text,info,false);
          used.push(box);
          labelled=true;
          break;
        }
        const home=slots[0] || screenAnchor;
        if(!labelled && home) {
          for(const distance of [17,29,42,57]) {
            let placed=false;
            for(const [dx,dy] of [[1,0],[0,-1],[-1,0],[0,1],[.8,-.7],[-.8,.7],[.8,.7],[-.8,-.7]]) {
              const x=home.x+dx*distance,y=home.y+dy*distance;
              const box=[x-w/2-3,y-font/2-2,x+w/2+3,y+font/2+2];
              if(!available(box,used,width,height)) continue;
              const tag=add(group,"g",{"data-polity":polity.id,"data-legend-key":polity.key});
              add(tag,"path",{d:`M${home.x} ${home.y}L${x} ${y}`,stroke:"#5d6654","stroke-width":.9});
              add(tag,"rect",{x:box[0],y:box[1],width:box[2]-box[0],height:box[3]-box[1],rx:2,fill:"#faf7e9","fill-opacity":.88});
              add(tag,"text",{x,y:y+font*.35,class:"territory-polity-name","font-size":font,"text-anchor":"middle"},name);
              inspectable(tag,info,false);
              used.push(box); placed=true; break;
            }
            if(placed) break;
          }
        }
      }
    }

    function placeTaiwanLabel(group,proj,used,font,name,info,polity) {
      const {width,height}=proj;
      const [x,y]=proj.xy([121.35,23.75]);
      const candidates=[[x+13,y+4],[x+13,y-13],[x+16,y+20],[x+22,y-24]];
      if(insetBox) candidates.push([x+9,insetBox.y-13],[x+24,insetBox.y-13],[x+6,insetBox.y-13]);
      const occupied=[...used,...[...group.querySelectorAll(".territory-polity-name")].map(label=>{
        const {x,y,width,height}=label.getBBox();
        return [x-2,y-2,x+width+2,y+height+2];
      })];
      const label=add(group,"g",{"data-polity":polity.id,"data-legend-key":polity.key});
      const text=add(label,"text",{class:"territory-polity-name","font-size":font},name);
      const glyph=text.getBBox();
      for(const [lx,ly] of candidates) {
        const box=[lx+glyph.x-2,ly+glyph.y-2,lx+glyph.x+glyph.width+2,ly+glyph.y+glyph.height+2];
        if(!available(box,occupied,width,height)) continue;
        const endY=ly-font/2;
        const byInset=insetBox && x>=insetBox.x-12 && y>insetBox.y && endY<insetBox.y;
        const lead=byInset?`M${x} ${y}L${insetBox.x-4} ${insetBox.y-4}L${lx} ${endY}`:`M${x} ${y}L${lx} ${endY}`;
        label.prepend(add(label,"path",{class:"territory-label-leader",d:lead}));
        text.setAttribute("x",lx);text.setAttribute("y",ly);
        inspectable(text,info,false);
        used.push(box);
        return true;
      }
      label.remove();
      return false;
    }

    function highlight(id) {
      highlighted=id;
      svg.querySelectorAll("[data-polity]").forEach(node=>{
        const match=node.dataset.legendKey===id;
        node.classList.toggle("territory-selected",match);
        node.classList.toggle("territory-muted",!!id && !match);
      });
      legend.querySelectorAll("button").forEach(button=>button.setAttribute("aria-pressed",button.dataset.legendKey===id));
    }

    function changeKind(area) {
      if(area.kind==="joint") return "joint";
      if(area.kind==="occupation") return "occupation";
      if(area.kind==="loss" || area.kind==="lost") return "loss";
      if(area.kind==="gain" || area.kind==="gained") return "gain";
      return scene?"transfer":"area";
    }

    const pointKind=item=>{
      if(item.kind==="mountain" || ((item.kind==="pass" || item.kind==="passes") && /山(?:脉)?$/.test(item.name || ""))) return "mountain";
      return item.kind==="pass" || item.kind==="passes" ? "passes" : "point";
    };

    function decorationSymbols(maps,hasFormer,hasNeighbors) {
      const names=new Set((decoration?.areas || []).map(changeKind));
      (decoration?.lines || []).filter(visibleAtScale).forEach(item=>names.add(lineKinds[item.kind]?item.kind:"line"));
      if(decoration?.moves?.some(visibleAtScale)) names.add("move");
      (decoration?.points || []).filter(visibleAtScale).forEach(item=>names.add(pointKind(item)));
      if(scene?.modern?.length) names.add("modern");
      if(scene?.locators?.length) names.add("locators");
      if(hasFormer) names.add("former");
      if(scene?.guide?.route || scene?.guide?.move) names.add("guideRoute");
      if(scene?.guide?.lines.length) names.add("guideFrontier");
      if(maps.some(map=>map.zones?.length)) names.add("zones");
      if(hasNeighbors) names.add("neighbors");
      return [...names];
    }
    function drawLegend(polities,maps,symbols) {
      legend.replaceChildren();
      if(lastLegendDetails!==legendDetails) lastLegendDetails?.replaceChildren();
      legendDetails?.replaceChildren();
      for(const p of polities) {
        const button=document.createElement("button");
        button.type="button"; button.className="territory-key"; button.dataset.polity=p.id;button.dataset.legendKey=p.key;
        button.setAttribute("aria-label","突出显示"+p.name);
        button.title=p.name;
        const swatch=document.createElement("i");
        swatch.style.backgroundColor=p.color; swatch.setAttribute("aria-hidden","true");
        if(p.guideReference) swatch.className="territory-reference-swatch";
        button.append(swatch,document.createTextNode(scene ? p.shortName || p.name : p.name));
        button.addEventListener("click",()=>highlight(highlighted===p.key?null:p.key));
        legend.append(button);
      }
      const controlZones=new Map(maps.flatMap(map=>map.controlZones || []).map(zone=>[zone.name,zone]));
      if(controlZones.size) {
        const key=document.createElement("span");
        key.className="territory-control-key-caption";
        key.textContent=[...controlZones.values()].some(zone=>zone.disputed)?"势力核心与争夺区示意":"势力核心示意";
        legend.append(key);
      }
      for(const [name,zone] of controlZones) {
        const key=document.createElement("span");
        const swatch=document.createElement("i");
        key.className="territory-control-key";
        swatch.setAttribute("aria-hidden","true");
        swatch.style.color=zone.color;
        if(zone.disputed) key.classList.add("territory-control-key-disputed");
        key.append(swatch,name);
        legend.append(key);
      }
      const groups=new Map(maps.flatMap(m=>m.places || []).filter(p=>p.group).map(p=>[p.group,p.color]));
      const pointLegend=maps.some(map=>map.eventPoints)?legend:legendDetails || legend;
      for(const [name,color] of groups) {
        const key=document.createElement("span");key.className="territory-point-key";
        const swatch=document.createElement("i");swatch.style.backgroundColor=color;
        key.append(swatch,document.createTextNode(name));pointLegend.append(key);
      }
      for(const kind of symbols) {
        const key=document.createElement("span");key.className="territory-layer-key";key.dataset.kind=kind;
        const style=kind==="guideRoute"?{name:"方向示意",color:"#9a4026",dash:true}:
          kind==="guideFrontier"?{name:"本段界线",color:"#9a4026"}:lineKinds[kind];
        const swatch=document.createElement("i");swatch.setAttribute("aria-hidden","true");
        if(style) {
          swatch.style.borderColor=style.color;
          swatch.style.borderTopStyle=style.dash?"dashed":"solid";
        }
        const label=decoration?.symbolLabels?.[kind] || (scene?.guide && kind==="former"?"前期轮廓":
          style?.name || ({area:"变化范围",gain:"新增／扩张",loss:"退出／退缩",transfer:"管辖易手",joint:"暂共管",occupation:"新增军事占领",zones:"早期邦国／分封辐射区（非严格实土国界）",neighbors:"淡色为同期周边范围",passes:"关隘",mountain:"山脉",locators:"变化区域定位",point:"变化地点"})[kind]);
        key.append(swatch,document.createTextNode(label));
        const essential=["area","gain","loss","transfer","joint","occupation","zones"].includes(kind) ||
          (scene?.guide && ["former","guideRoute","guideFrontier"].includes(kind));
        (essential ? legend : legendDetails || legend).append(key);
      }
      const notes=[...new Set(maps.map(map=>map.legendNote).filter(Boolean))];
      if(notes.length) {
        const note=document.createElement("span");
        note.className="territory-legend-note";
        note.textContent=notes.join(" ");
        legend.append(note);
      }
      lastLegendDetails=legendDetails;
    }

    function drawHistoricalPlate(image,width,height) {
      title.textContent=image.title || currentMap.label;
      desc.textContent=image.alt || currentMap.description;
      plate.replaceChildren();
      const href=(currentChapter.assetBase || "")+image.src;
      const zoom=add(plate,"a",{href,target:"_blank",rel:"noopener","aria-label":"查看整幅原图"});
      add(zoom,"image",{x:0,y:0,width,height,href,preserveAspectRatio:"xMidYMid meet"});
      if(lastLegendKey===legendKey) return;
      lastLegendKey=legendKey;
      legend.replaceChildren();
      legendDetails?.replaceChildren();
      const full=document.createElement("a");full.textContent="查看整幅原图";full.href=href;
      full.target="_blank";full.rel="noopener";legend.append(full);
      const note=document.createElement("span");note.textContent="按原图比例显示，与并列图的比例尺不同。";legend.append(note);
      if(image.url) {
        const source=document.createElement("a");source.href=image.url;source.textContent=image.credit || "图版出处";
        source.target="_blank";source.rel="noopener";legend.append(source);
      }
      if(image.licenseUrl) {
        const license=document.createElement("a");license.href=image.licenseUrl;license.textContent="图版许可";
        license.target="_blank";license.rel="noopener";legend.append(license);
      }
    }

    function visiblePlaces(map) {
      const places=(map.places || []).filter(visibleAtScale);
      // On a site map the finds themselves carry the story, even on a narrow screen.
      if(!compactOverview() || !(map.polities?.length || map.zones?.length || map.controlZones?.length)) return places;
      return places.filter(place=>{
        const name=baseName(place.name).split("·").at(-1);
        return place.capital || /都城|国都|王都|首都|[秦楚燕赵魏齐韩宋辽金吴晋隋唐元明清]都$/.test(place.owner || "") ||
          (name.length>1 && map.politicalCentres?.includes(name));
      });
    }

    function stageContents(parent,labelParent,map,shown,basis,focusObstacles) {
      const {width,height}=basis;
      const zones=drawZones(parent,map,basis).filter(visibleAtScale);
      const shapes=shown.map(p=>drawShape(parent,p,basis,map)).filter(Boolean);
      const used=[...labelObstacles(width,height),...focusObstacles];
      const labels=add(labelParent,"g",{class:"territory-labels"});
      const localInset=insetBox && currentChapter.id==="hong-kong-macao";
      drawControlZones(parent,labels,map,basis,used);
      if(!cityMarks.length) drawPlaces(labels,map,shown,basis,used,width,height,Boolean(localInset || scene?.guide?.siteMap),visiblePlaces(map));
      const primaryZone=zones.find(zone=>zone.name.includes("洛邑王畿核心"));
      if(primaryZone) drawMapAnnotation(labels,primaryZone,basis,used,"zone");
      polityLabels(labels,localInset?shapes.filter(shape=>shape.polity.id!=="HKG" && shape.polity.id!=="MAC"):shapes,basis,used,width,height,map);
      const coreZonesOnly=compactOverview() || scene?.cities;
      for(const zone of zones) {
        if(zone!==primaryZone && (!coreZonesOnly || !shapes.length && zone.kind==="core")) {
          drawMapAnnotation(labels,zone,basis,used,"zone");
        }
      }
      return {labels,used};
    }

    const validPoint=coords=>Array.isArray(coords) && coords.length>=2 && Number.isFinite(coords[0]) && Number.isFinite(coords[1]);
    function routePath(coords,basis,close=false) {
      if(!Array.isArray(coords) || coords.length<(close?3:2) || !coords.every(validPoint)) return "";
      return coords.map((p,i)=>{
        const [x,y]=basis.xy(p);
        return (i?"L":"M")+x.toFixed(2)+","+y.toFixed(2);
      }).join("")+(close?"Z":"");
    }

    function prepareReference() {
      const next=scene?.guide?overlay:grid;
      if(reference.nextSibling!==next) svg.insertBefore(reference,next);
      const modern=scene?.modern;
      if(modernReference===modern) return;
      modernReference=modern;
      reference.replaceChildren();
      const outline=(modern || []).flatMap(({coordinates,closed})=>{
        if(!Array.isArray(coordinates) || coordinates.length<2 || !coordinates.every(validPoint)) return [];
        return [coordinates.map(([lon,lat],i)=>(i?"L":"M")+lon+","+(-lat)).join("")+(closed?"Z":"")];
      }).join("");
      if(outline) {
        add(reference,"path",{class:"territory-modern-halo",d:outline});
        add(reference,"path",{class:"territory-modern-outline",d:outline});
      }
    }

    function earlierRings(shown) {
      if(!scene?.previousMap || compare) return [];
      const previous=scene.previousMap.mainMap ? {...scene.previousMap,...scene.previousMap.mainMap} : scene.previousMap;
      const currentFeatures=new Set(shown.flatMap(polity=>polity.features));
      const previousPolities=resolvePolities(previous);
      const ids=scene.previousPolities;
      return previousPolities.filter(p=>!ids || ids.includes(p.id)).flatMap(p=>p.features)
        .filter(feature=>!currentFeatures.has(feature)).flatMap(feature=>feature.rings);
    }

    // Sample only the onscreen source outline. Keep older edges where they
    // diverge from the selected year's solid outlines.
    function sampleRings(rings,basis,step,visit,endRing) {
      const max=[basis.width+3,basis.height+3];
      for(const ring of rings) {
        for(let i=0;i<ring.length;i++) {
          const a=basis.xy(ring[i]),b=basis.xy(ring[(i+1)%ring.length]);
          let start=0,end=1;
          for(let axis=0;axis<2;axis++) {
            const delta=b[axis]-a[axis];
            if(delta===0) {
              if(a[axis]<-3 || a[axis]>max[axis]) end=-1;
            } else {
              const low=(-3-a[axis])/delta,high=(max[axis]-a[axis])/delta;
              start=Math.max(start,Math.min(low,high));
              end=Math.min(end,Math.max(low,high));
            }
          }
          if(end<start) continue;
          const count=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*(end-start)/step));
          for(let j=0;j<=count;j++) {
            const t=start+(end-start)*j/count;
            visit(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);
          }
        }
        endRing?.();
      }
    }

    function drawFormer(parent,rings,shown,basis) {
      const currentRings=scene?.guide?.showFullPrevious?[]:shown.flatMap(polity=>polity.features.flatMap(feature=>feature.rings));
      const cells=new Set();
      const step=3;
      sampleRings(currentRings,basis,step,(x,y)=>{
        const gx=Math.floor(x/step),gy=Math.floor(y/step);
        for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) cells.add((gx+dx)+":"+(gy+dy));
      });
      let last=null,points=[],paths=[];
      const finishPart=()=>{
        if(points.length>2) paths.push("M"+points.join("L"));
        points=[];last=null;
      };
      sampleRings(rings,basis,step,(x,y)=>{
        if(cells.has(Math.floor(x/step)+":"+Math.floor(y/step))) {finishPart();return;}
        if(last) {
          const distance=Math.hypot(x-last[0],y-last[1]);
          if(distance>step*1.25) finishPart();
          else if(distance<.15) return;
        }
        points.push(x.toFixed(1)+","+y.toFixed(1));last=[x,y];
      },finishPart);
      if(paths.length) {
        const d=paths.join("");
        const trail=add(parent,"g",{class:"territory-former-boundary","aria-hidden":true});
        add(trail,"path",{class:"territory-former-halo",d});
        add(trail,"path",{class:"territory-former-outline",d});
      }
    }

    function drawZones(parent,map,basis) {
      return (map.zones || []).flatMap(zone=>{
        const rings=zone.rings || [zone.coordinates];
        const d=rings.map(ring=>routePath(ring,basis,true)).filter(Boolean).join("");
        if(!d) return [];
        const kind=zone.kind==="core"?"core":"influence";
        const color=zone.color || (kind==="core"?"#9b4d36":"#987043");
        const area=add(parent,"path",{class:"territory-early-zone","data-kind":kind,d,fill:color,stroke:edgeColor(color),"fill-rule":"evenodd"});
        const info={title:zone.name,year:map.label,kind:kind==="core"?"早期邦国核心示意":"早期分封与文化影响示意",note:zone.note};
        add(area,"title",{},[info.title,info.kind].join(" · "));
        inspectable(area,info);
        const points=rings[0] || [];
        const coordinates=zone.anchor || [0,1].map(i=>points.reduce((total,p)=>total+p[i],0)/points.length);
        return [{...zone,coordinates,info}];
      });
    }

    function drawControlZones(parent,labels,map,basis,used) {
      for(const zone of map.controlZones || []) {
        const d=routePath(zone.coordinates,basis,true);
        if(!d) continue;
        let fill=zone.color;
        if(zone.disputed) {
          const id=`territory-disputed-${instanceId}-${++controlHatchSequence}`;
          const pattern=add(add(parent,"defs",{}),"pattern",{id,width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(35)"});
          add(pattern,"rect",{width:6,height:6,fill:zone.color,opacity:.17});
          add(pattern,"path",{d:"M1 0V6",stroke:zone.color,"stroke-width":1.65});
          fill=`url(#${id})`;
        }
        const area=add(parent,"path",{class:"territory-control-zone",d,fill,stroke:zone.color,"data-control-name":zone.name});
        const info={title:zone.name,year:map.label,kind:"势力核心或争夺地带示意",note:zone.note};
        add(area,"title",{},info.title);
        inspectable(area,info);
        drawMapAnnotation(labels,{name:zone.name,coordinates:zone.anchor},basis,used,"control-zone");
      }
    }

    function drawMapAnnotation(parent,item,basis,used,kind) {
      const coordinates=kind==="neighbor"?[item.lon,item.lat]:item.coordinates;
      if(!validPoint(coordinates)) return;
      const name=labelAtScale(item,item.name);
      if(!name) return;
      const [x,y]=basis.xy(coordinates);
      const {width,height}=basis;
      if(x<4 || x>width-4 || y<16 || y>height-5) return;
      const size=kind==="neighbor"?(width<500?10:12):(width<500?11:13);
      const tag=add(parent,"g",{class:"territory-"+kind+"-label"});
      if(kind==="neighbor" && item.reference) {
        tag.classList.add("territory-neighbor-name");
        tag.dataset.range=item.rangeIds[0];
      }
      const text=add(tag,"text",{"font-size":size},name);
      const metrics=item.labelFits?text.getBBox():{x:0,y:-size,width:textWidth(name,size),height:size};
      text.remove();
      const w=metrics.width;
      const core=kind==="zone" && item.name.includes("洛邑王畿核心");
      const offsets=kind==="zone" || kind==="control-zone" ? [[-w/2,0],[-w/2,-17],[-w/2,15],[8,-14],[-w-8,-14],[-w/2,-31],
        [21,-29],[-w-21,-29],[-w/2,-46],[32,-43],[-w-32,-43],[27,30],[-w-27,30],[-w/2,43]]
        : kind==="inset-anchor" ? [[-w-13,-8],[-w-13,15],[13,-8],[13,15],[-w-23,15],[-w-23,24],[-w-20,-24]]
        : kind==="guide" ? [[19,-22],[-w-19,-22],[-w/2,-32],[33,-33],[-w-33,-33],
          [-w/2,-51],[19,22],[-w-19,22],[-w/2,32],[36,-5],[-w-36,-5],[46,24],[-w-46,24],[-w/2,52],
          [63,-16],[-w-63,-16],[63,18],[-w-63,18],[76,5],[-w-76,5]]
        : [[7,4],[-w-7,4],[-w/2,-8],[-w/2,15],[9,-10],[-w-9,-10],[-w/2,-22],[18,15],[-w-18,15],
          [11,28],[-w-11,28],[30,20],[-w-30,20],[30,-12],[-w-30,-12],[-w/2,34]];
      if(core) offsets.push([48,4],[-w-48,4],[73,-2],[-w-73,-2],[55,23],[-w-55,23],[60,-32],[-w-60,-32]);
      if(item.fullOnly && !item.keepNearAnchor) {
        offsets.push([12,-34],[-w-12,-34],[35,6],[-w-35,6]);
        if(height<175) offsets.push([22,-24],[31,-24],[-w-50,-11],[-w-50,6],[-w-50,18]);
      }
      const prefers=core?"north":
        kind==="neighbor" && (item.name==="渤海" || x>width*.84)?"west":item.labelSide;
      const nearby=preferredOffsets(offsets,prefers,size).map(([dx,dy])=>[x+dx,y+dy]);
      if(kind==="neighbor" && !item.keepNearAnchor && (height<175 || item.fullOnly)) {
        const margin=8,right=width-w-margin;
        const side=x<width/2?[margin,right]:[right,margin];
        const rows=item.fullOnly?[.53,.68,.37,.28,.81]:[.53,.68,.37];
        if(item.fullOnly && height<175) side.push(width*.15,width*.85-w);
        nearby.push(...side.flatMap(lx=>rows.map(row=>[lx,height*row])));
      }
      const pad=kind==="guide"?6:2;
      const position=nearby.map(([lx,ly])=>({lx,ly,box:[lx-pad,ly-size-(kind==="guide"?pad:1),lx+w+pad,ly+pad+1]}))
        .find(({lx,ly,box})=>available(box,used,width,height) &&
          (!item.labelFits || item.labelFits(lx+metrics.x+w/2,ly+metrics.y+metrics.height/2)));
      if(kind!=="neighbor" && !position) {tag.remove();return;}
      const info=item.info || {title:item.name,year:item.year,kind:"周边格局",note:item.note};
      const neighborPin=kind==="neighbor" && !item.reference && (!item.labelFits || item.labelFits(x,y));
      if(kind==="neighbor" && !item.reference && !neighborPin && !position) {tag.remove();return;}
      if(neighborPin) {
        if(!position && !available([x-4,y-4,x+4,y+4],used,width,height)) {tag.remove();return;}
        add(tag,"circle",{class:"territory-neighbor-hit",cx:x,cy:y,r:7,fill:"transparent"});
        add(tag,"circle",{cx:x,cy:y,r:2.1,class:"territory-neighbor-pin"});
      }
      if(kind==="neighbor" && !item.reference) inspectable(tag,info);
      if(kind==="neighbor" && item.reference && !position) {tag.remove();return;}
      if(position) {
        if(kind==="guide" || ((kind==="neighbor"?neighborPin:!item.reference) && Math.hypot(Math.max(position.lx-x,x-position.lx-w,0),position.ly-y)>22)) {
          const endX=Math.max(position.lx,Math.min(position.lx+w,x));
          const length=Math.hypot(endX-x,position.ly-size/2-y);
          const t=kind==="guide" && length>11?11/length:0;
          const sx=x+(endX-x)*t,sy=y+(position.ly-size/2-y)*t;
          add(tag,"path",{class:kind==="neighbor"?"territory-neighbor-leader":"territory-label-leader",d:`M${sx} ${sy}L${endX} ${position.ly-size/2}`});
        }
        if(kind==="guide") {
          const [left,top,right,bottom]=position.box;
          add(tag,"rect",{x:left,y:top,width:right-left,height:bottom-top,rx:5});
        }
        if(item.site) {
          const [left,top,right,bottom]=position.box;
          add(tag,"rect",{x:left,y:top,width:right-left,height:bottom-top,rx:3,fill:"#fbfaf4","fill-opacity":.91});
        }
        if(item.site) {
          const [left,top,right,bottom]=position.box;
          add(tag,"rect",{x:left,y:top,width:right-left,height:bottom-top,rx:3,fill:"#fbfaf4","fill-opacity":.91});
        }
        text.setAttribute("x",position.lx);
        text.setAttribute("y",position.ly);
        tag.append(text);
        if(item.keepNearAnchor) {
          const {x,y,width,height}=text.getBBox();
          used.push([x-4,y-4,x+width+4,y+height+4]);
        } else used.push(position.box);
      } else used.push([x-4,y-4,x+4,y+4]);
      if(kind==="zone") inspectable(tag,info,false);
      add(tag,"title",{},[item.name,item.note].filter(Boolean).join(" · "));
      return Boolean(position);
    }

    function drawOffscreenNeighbors(parent,neighbors,basis,used,remaining) {
      if(remaining<=0) return;
      const {width,height}=basis,size=width<500?10:12;
      const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
      const edges=new Set();
      const outside=neighbors.filter(n=>validPoint([n.lon,n.lat])).map(neighbor=>{
        const [x,y]=basis.xy([neighbor.lon,neighbor.lat]);
        const dx=x-width/2,dy=y-height/2;
        return {neighbor,dx,dy,xRatio:dx/(width/2),yRatio:dy/(height/2)};
      }).filter(({xRatio,yRatio})=>Math.abs(xRatio)>1 || Math.abs(yRatio)>1);
      for(const {neighbor,dx,dy,xRatio,yRatio} of outside) {
        if(remaining<=0) break;
        const onSide=Math.abs(xRatio)>=Math.abs(yRatio);
        const edge=onSide?(dx<0?"west":"east"):(dy<0?"north":"south");
        if(edges.has(edge)) continue;
        const scale=1/Math.max(Math.abs(xRatio),Math.abs(yRatio));
        const arrow=onSide?(dx<0?"←":"→"):(dy<0?"↑":"↓");
        const name=onSide && dx<0?arrow+" "+neighbor.name:neighbor.name+" "+arrow;
        const w=textWidth(name,size)+4;
        const left=onSide?(dx<0?9:width-w-9):clamp(width/2+dx*scale-w/2,9,width-w-9);
        const base=onSide?clamp(height/2+dy*scale,34,height-45):(dy<0?32:height-14);
        const candidate=[0,23,-23,45,-45,70,-70].map(shift=>{
          const x=onSide?left:clamp(left+shift,9,width-w-9),y=onSide?base+shift:base;
          return {x,y,box:[x-3,y-size-3,x+w+2,y+3]};
        }).find(({box})=>available(box,used,width,height));
        if(!candidate) continue;
        const {x,y,box}=candidate;
        const title=neighbor.name+"（图外）";
        const tag=add(parent,"g",{class:"territory-neighbor-label territory-neighbor-offscreen"});
        add(tag,"rect",{x:box[0],y:box[1],width:box[2]-box[0],height:box[3]-box[1],rx:3});
        add(tag,"text",{x,y,"font-size":size},name);
        add(tag,"title",{},[title,neighbor.note].filter(Boolean).join(" · "));
        inspectable(tag,{title,year:neighbor.year,kind:"周边方位",note:neighbor.note});
        used.push(box);edges.add(edge);remaining--;
      }
    }

    function drawLocators(parent,basis) {
      const {width,height}=basis;
      for(const locator of scene?.locators || []) {
        if(!validPoint(locator.coordinates)) continue;
        if(insetBox && Math.hypot(...locator.coordinates.map((value,index)=>value-scene.inset.anchor[index]))<.85) continue;
        const [x,y]=basis.xy(locator.coordinates);
        if(x<13 || x>width-13 || y<13 || y>height-13) continue;
        const group=add(parent,"g",{class:"territory-change-locator",transform:`translate(${x} ${y})`});
        add(group,"circle",{class:"territory-locator-hit",r:13});
        add(group,"circle",{class:"territory-locator-halo",r:10});
        add(group,"circle",{class:"territory-locator-ring",r:10});
        if(scene.pulse) add(group,"circle",{class:"territory-change-pulse territory-locator-pulse",r:15});
        add(group,"title",{},locator.label);
        inspectable(group,{title:locator.label,year:currentMap.label,kind:"变化区域定位",note:locator.note || decoration?.note});
      }
    }

    function revealGuideFrame(node,cue) {
      const step=cue.frames[cue.frameIndex];
      const through=step.through ?? Infinity;
      for(const mark of node.querySelectorAll("[data-guide-frame]")) {
        mark.setAttribute("display",Number(mark.dataset.guideFrame)===cue.frameIndex?"inline":"none");
      }
      for(const aperture of node.querySelectorAll("[data-guide-aperture]")) {
        aperture.setAttribute("display",Number(aperture.dataset.guideAperture)===cue.frameIndex?"inline":"none");
      }
      for(const segment of node.querySelectorAll("[data-guide-through]")) {
        const stop=Number(segment.dataset.guideThrough);
        segment.dataset.guideMuted=stop>through;
        const arrow=segment.querySelector("[data-guide-arrow]");
        if(arrow) {
          const arrowStop=through===Infinity?(cue.route || cue.move).length-1:through;
          segment.dataset.guideCurrent=stop===arrowStop;
          if(stop===arrowStop) arrow.setAttribute("marker-end",arrow.dataset.guideArrow);
          else arrow.removeAttribute("marker-end");
        }
      }
      for(const frontier of node.querySelectorAll("[data-guide-line]")) {
        frontier.setAttribute("display",step.hideFrontiers?"none":"inline");
        frontier.dataset.guideMuted=step.line!==undefined && Number(frontier.dataset.guideLine)!==step.line;
      }
    }

    function setGuideFrame(index) {
      const cue=scene?.guide;
      if(!cue?.frames[index]) return;
      cue.frameIndex=index;
      const node=layers.at(-1)?.node.querySelector(".territory-guide-cue");
      if(node) revealGuideFrame(node,cue);
      positionInsetGuide();
      updateGuidePosition();
    }

    function guideFocus() {
      const cue=scene?.guide;
      return cue?.frames[cue.frameIndex];
    }

    function updateGuidePosition() {
      if(!onGuidePosition) return;
      const focus=guideFocus();
      if(!camera || !(viewport?.factor>1) || focus?.overview || !validPoint(focus?.at)) {
        onGuidePosition(null);
        return;
      }
      const {width,height}=camera;
      const [x,y]=camera.xy(focus.at);
      const visible=x>=8 && x<=width-8 && y>=8 && y<=height-8;
      onGuidePosition(visible?null:{label:focus.label,x,y,width,height});
    }

    function guideViewport() {
      const focus=guideFocus();
      if(!camera || !(viewport?.factor>1) || !validPoint(focus?.at)) return;
      const {width,height}=camera;
      const [x,y]=stageProjection(width,height).xy(focus.at);
      return {factor:viewport.factor,x:viewport.x+.5-x/width,y:viewport.y+.5-y/height};
    }

    function guideVeil(overlay,defs,basis,suffix,cue) {
      const {width,height}=basis;
      const gradient=add(defs,"radialGradient",{id:`territory-veil-edge-${suffix}`});
      add(gradient,"stop",{offset:".52","stop-color":"black"});
      add(gradient,"stop",{offset:"1","stop-color":"white"});
      const mask=add(overlay,"mask",{id:`territory-veil-${suffix}`,maskUnits:"userSpaceOnUse",x:0,y:0,width,height});
      add(mask,"rect",{width,height,fill:"white"});
      cue.frames.forEach((frame,i)=>{
        if(frame.overview) {
          add(mask,"rect",{width,height,fill:"black","data-guide-aperture":i});
          return;
        }
        const route=cue.route || cue.move || [];
        const line=frame.hideFrontiers?[]:(frame.line===undefined?cue.lines.flatMap(item=>item.coordinates):cue.lines[frame.line]?.coordinates || []);
        const locations=[frame.at,...line,...(frame.context || [])];
        for(const trace of frame.traces || []) if(!trace.insetOnly) locations.push(...trace.coordinates);
        for(const landmark of frame.landmarks || []) if(!landmark.insetOnly) locations.push(landmark.at);
        if(frame.through === undefined) locations.push(...route);
        else if(frame.through>0) locations.push(route[frame.through-1]);
        const points=locations.filter(validPoint).map(basis.xy);
        const xs=points.map(([x])=>x),ys=points.map(([,y])=>y);
        const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys);
        const radius=Math.max(39,Math.min(width*.14,height*.23,122));
        add(mask,"ellipse",{cx:(left+right)/2,cy:(top+bottom)/2,rx:(right-left)*.75+radius,ry:(bottom-top)*.75+radius*.86,
          fill:`url(#territory-veil-edge-${suffix})`,"data-guide-aperture":i});
      });
      add(overlay,"rect",{class:"territory-guide-veil",width,height,mask:`url(#territory-veil-${suffix})`});
    }

    function drawGuideCue(parent,defs,basis,suffix,occupied,compact=false) {
      const cue=scene?.guide;
      if(!cue || !validPoint(cue.at)) return;
      const overlay=add(parent,"g",{class:"territory-guide-cue","data-guide-cue":cue.id,"aria-hidden":true});
      if(!compact) guideVeil(overlay,defs,basis,suffix,cue);
      for(const [index,line] of cue.lines.entries()) {
        const d=routePath(line.coordinates,basis);
        if(!d) continue;
        const frontier=add(overlay,"g",{"data-guide-line":index});
        add(frontier,"path",{class:"territory-guide-line-halo",d});
        add(frontier,"path",{class:`territory-guide-line territory-guide-line--${line.kind || "frontier"}`,d});
      }
      const route=cue.route || cue.move;
      if(route?.length>=2 && route.every(validPoint)) {
        const points=route.map(basis.xy);
        const id=`territory-guide-arrow-${suffix}`;
        const marker=add(defs,"marker",{id,viewBox:"0 0 10 10",refX:8,refY:5,markerWidth:4,markerHeight:4,orient:"auto"});
        add(marker,"path",{d:"M0 0L10 5L0 10Z",fill:"#963d29"});
        for(const [i,[ex,ey]] of points.slice(1).entries()) {
          const [sx,sy]=points[i];
          const d=cue.route?`M${sx} ${sy}L${ex} ${ey}`:`M${sx} ${sy}Q${(sx+ex)/2+18} ${(sy+ey)/2-12} ${ex} ${ey}`;
          const segment=add(overlay,"g",{"data-guide-through":i+1});
          add(segment,"path",{class:"territory-guide-line-halo",d});
          add(segment,"path",{class:`territory-guide-line${cue.route?" territory-guide-route":""}`,d,"data-guide-arrow":`url(#${id})`});
        }
        if(cue.route) {
          for(const [i,[cx,cy]] of points.slice(0,-1).entries()) {
            add(overlay,"circle",{class:"territory-guide-waypoint",cx,cy,r:3.6,"data-guide-through":i});
            occupied.push([cx-4,cy-4,cx+4,cy+4]);
          }
        }
      }
      const anchorObstacles=(compact?[cue.frames[cue.frameIndex]]:cue.frames).map(({at})=>{
        const [cx,cy]=basis.xy(at);
        return [cx-12,cy-12,cx+12,cy+12];
      });
      const labelObstacles=[...occupied,...anchorObstacles];
      occupied.push(...anchorObstacles);
      const directionId=`territory-guide-direction-${suffix}`;
      if(cue.frames.some(frame=>frame.traces?.some(trace=>trace.kind==="direction"))) {
        const marker=add(defs,"marker",{id:directionId,viewBox:"0 0 10 10",refX:8,refY:5,markerWidth:3.4,markerHeight:3.4,orient:"auto"});
        add(marker,"path",{d:"M0 0L10 5L0 10Z",fill:"#a04b25"});
      }
      for(const [i,frame] of cue.frames.entries()) {
        if(compact && i!==cue.frameIndex) continue;
        const [cx,cy]=basis.xy(frame.at);
        const mark=add(overlay,"g",{"data-guide-frame":i});
        if(frame.overview) continue;
        if(frame.color) mark.style.setProperty("--territory-guide-accent",frame.color);
        if(frame.region) {
          const [edgeX,edgeY]=basis.xy([frame.at[0]+frame.region[0],frame.at[1]+frame.region[1]]);
          add(mark,"ellipse",{class:"territory-guide-region",cx,cy,rx:Math.max(10,Math.abs(edgeX-cx)),ry:Math.max(8,Math.abs(edgeY-cy))});
        }
        for(const trace of (frame.traces || []).filter(item=>compact || !item.insetOnly)) {
          const d=routePath(trace.coordinates,basis);
          if(!d) continue;
          add(mark,"path",{class:"territory-guide-trace-halo",d});
          const direction=trace.kind==="direction";
          const path=add(mark,"path",{class:`territory-guide-trace territory-guide-trace--${trace.kind}`,d,pathLength:1});
          if(direction) path.setAttribute("marker-end",`url(#${directionId})`);
        }
        const used=[...labelObstacles];
        const landmarks=(frame.landmarks || []).filter(landmark=>compact || !landmark.insetOnly);
        if(!compact) {
          add(mark,"circle",{class:"territory-guide-pulse",cx,cy,r:13});
          add(mark,"circle",{class:"territory-guide-ring",cx,cy,r:10});
          add(mark,"circle",{class:"territory-guide-dot",cx,cy,r:3.5});
        } else if(!frame.inset) {
          add(mark,"circle",{class:"territory-guide-ring",cx,cy,r:6});
          add(mark,"circle",{class:"territory-guide-dot",cx,cy,r:2.5});
        }
        for(const landmark of landmarks) {
          const [x,y]=basis.xy(landmark.at);
          if(landmark.span) {
            const [ex,ey]=basis.xy(landmark.at.map((value,axis)=>value+landmark.span[axis]));
            add(mark,"ellipse",{class:"territory-guide-reference-area",cx:x,cy:y,rx:Math.max(8,Math.abs(ex-x)),ry:Math.max(4,Math.abs(ey-y))});
          } else if(landmark.pin!==false) {
            add(mark,"circle",{class:"territory-guide-landmark",cx:x,cy:y,r:3.5});
            used.push([x-5,y-5,x+5,y+5]);
          }
        }
        if(!compact && drawMapAnnotation(mark,{coordinates:frame.at,name:frame.label},basis,used,"guide")) occupied.push(used.at(-1));
        for(const landmark of landmarks) {
          if(drawMapAnnotation(mark,{coordinates:landmark.at,name:landmark.label,labelSide:landmark.labelSide},basis,used,"guide-reference")) {
            occupied.push(used.at(-1));
          }
        }
      }
      revealGuideFrame(overlay,cue);
      return overlay;
    }

    function drawChangeAreas(geometries,defs,basis,suffix,identify) {
      const patterns=new Map();
      for(const area of decoration.areas || []) {
        const d=(area.rings || []).map(r=>routePath(r,basis,true)).filter(Boolean).join("");
        if(!d) continue;
        const kind=changeKind(area);
        const loss=kind==="loss",gain=kind==="gain";
        const joint=kind==="joint";
        const color=area.color || (loss?"#98342e":gain?"#075b47":joint?"#28566d":"#845220");
        const patternKey=kind+color;
        if(!patterns.has(patternKey)) {
          const id="territory-hatch-"+suffix+"-"+patterns.size;
          const pattern=add(defs,"pattern",{id,width:10,height:10,patternUnits:"userSpaceOnUse"});
          add(pattern,"rect",{width:10,height:10,fill:gain?"#e7e8ba":loss?"#fae2ce":joint?"#d7e9eb":"#f9e5aa","fill-opacity":.53});
          add(pattern,"path",{d:loss?"M-2 -2L12 12M-2 8L2 12M8 -2L12 2M-2 12L12 -2M8 12L12 8M-2 2L2 -2":"M-2 12L12 -2M8 12L12 8M-2 2L2 -2",fill:"none",stroke:color,"stroke-width":loss?.9:1.45,"stroke-opacity":.85});
          patterns.set(patternKey,id);
        }
        add(geometries,"path",{class:"territory-change-halo",d,fill:"none",stroke:"#fff5d2","stroke-width":4.8});
        const mark=add(geometries,"path",{class:"territory-change-area","data-kind":kind,d,fill:"url(#"+patterns.get(patternKey)+")",
          stroke:color,"stroke-width":2.2,"fill-rule":"evenodd"});
        if(scene?.pulse) add(geometries,"path",{class:"territory-change-pulse",d,fill:"none",stroke:"#fff2a3","stroke-width":5});
        identify?.(mark,area,loss?"失去的范围":gain?"新增的范围":joint?"共管范围":"变化范围");
      }
    }

    function decorationContents(geometries,markers,defs,basis,suffix,occupied,namedPlaces) {
      if(!decoration) return;
      const candidates=[];
      const {width,height}=basis;
      function identify(mark,item,kind) {
        const physical=lineKinds[item.kind]?.date || (kind==="山脉"?"山脉位置参照":kind==="关隘"?"关隘位置参照":"");
        const info={title:item.name || item.label || kind,year:String(item.year || (physical ? physical+" · 对照"+currentMap.label : currentChapter.date)),
          owner:item.owner || "",note:item.note || (item.name && item.label) || lineKinds[item.kind]?.note || (physical?"":decoration.note) || "",kind};
        add(mark,"title",{},[info.title,info.year].join(" · "));
        inspectable(mark,info);
        return info;
      }
      const markerId="territory-arrow-"+suffix;
      if(decoration.moves?.some(visibleAtScale)) {
        const marker=add(defs,"marker",{id:markerId,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:4.7,markerHeight:4.7,orient:"auto"});
        add(marker,"path",{d:"M0 0L10 5L0 10Z",fill:"#8a4034"});
      }
      drawChangeAreas(geometries,defs,basis,suffix,identify);
      function line(item,coords,move) {
        let d=routePath(coords,basis);
        if(!d) return;
        const visible=coords.map(basis.xy).filter(([x,y])=>x>=0 && x<=width && y>=0 && y<=height);
        let anchor=visible[Math.floor(visible.length/2)];
        if(move) {
          const [a,b]=coords.map(basis.xy);
          const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
          if(length<1) return;
          const bend=Math.min(60,Math.max(7,length*.25))*(dx<0?-1:1);
          const cx=(a[0]+b[0])/2+dy/length*bend,cy=(a[1]+b[1])/2-dx/length*bend;
          d=`M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`;
          anchor=[a[0]*.25+cx*.5+b[0]*.25,a[1]*.25+cy*.5+b[1]*.25];
        }
        const mark=add(geometries,"g",{class:move?"territory-capital-move":"territory-detail-line","data-kind":item.kind || (move?"move":"line")});
        const style=lineKinds[move?"move":item.kind] || lineKinds.line;
        const color=item.color || style.color;
        add(mark,"path",{class:"territory-route-hit",d,fill:"none",stroke:"transparent","stroke-width":12});
        const contextual=["rain","ridge","river","canal"].includes(item.kind);
        const weight=item.kind==="rain"?1.35:contextual?1.9:item.kind==="frontier"?3.5:2.8;
        add(mark,"path",{d,fill:"none",stroke:"#fff9e8","stroke-width":weight+(contextual?1.3:item.kind==="frontier"?3.3:2.2),"stroke-linecap":"round"});
        const attrs={d,fill:"none",stroke:color,"stroke-width":weight,"stroke-linecap":"round","stroke-linejoin":"round"};
        if(style.dash) attrs["stroke-dasharray"]=style.dash;
        if(move) attrs["marker-end"]="url(#"+markerId+")";
        add(mark,"path",attrs);
        const info=identify(mark,item,style.name);
        if(anchor) candidates.push({item,info,anchor,alternates:["frontier","canal"].includes(item.kind)?visible:[],rank:item.kind==="frontier"?-1:move?0:["boundary","territorialSea","maritimeRights"].includes(item.kind)?1:4,kind:move?"move":item.kind || "line"});
      }
      for(const item of (decoration.lines || []).filter(visibleAtScale)) {
        if(!scene?.guide?.lines.some(guideLine=>guideLine.coordinates===item.coordinates)) line(item,item.coordinates,false);
      }
      const moves=scene?.guide?[]:decoration.moves || [];
      for(const item of moves.filter(visibleAtScale)) line(item,[item.from,item.to],true);
      const points=(scene?.guide || scene?.cities || compactOverview())?[]:decoration.points || [];
      for(const item of points) {
        if(!visibleAtScale(item) || !validPoint(item.coordinates)) continue;
        const [x,y]=basis.xy(item.coordinates);
        if(x<-10 || y<-10 || x>width+10 || y>height+10) continue;
        if(namedPlaces.some(place=>samePlace(place,item))) {
          add(markers,"circle",{class:scene?.pulse?"territory-embedded-change territory-change-pulse":"territory-embedded-change",cx:x,cy:y,r:7});
          continue;
        }
        const kind=pointKind(item);
        const mark=add(markers,"g",{class:"territory-detail-point","data-kind":kind,transform:`translate(${x} ${y})`});
        add(mark,"circle",{r:10,fill:"transparent"});
        const glyph={
          mountain:["M-9 5L-2 -6L2 0L5 -4L10 5Z","#645c43","山脉"],
          passes:["M-7 5V-4H-4V-7H-1V-4H2V-7H5V-4H7V5H2V1H-2V5Z","#594a68","关隘"],
          point:["M0 -6L6 0L0 6L-6 0Z","#9b502b","变化地点"]
        }[kind];
        if(kind==="point" && scene?.pulse) add(mark,"circle",{class:"territory-change-pulse",r:8,fill:"none",stroke:"#fff2a3","stroke-width":3});
        add(mark,"path",{d:glyph[0],stroke:"#fff9e8","stroke-width":1.5,fill:item.color || glyph[1]});
        const info=identify(mark,item,glyph[2]);
        candidates.push({item,info,anchor:[x,y],rank:kind==="point"?2:3,kind});
      }
      // Keep the full, dated annotation in the inspector. Put a few short
      // names directly on the map, prioritising the current historical change.
      if(compactOverview()) return;
      const counts=new Map();
      const labelGroup=add(markers,"g",{class:"territory-detail-labels"});
      let labelCount=0;
      for(const {item,info,anchor,alternates,kind} of candidates.sort((a,b)=>a.rank-b.rank)) {
        if(labelCount>=(width<500?5:9)) break;
        if(scene?.cities && !["frontier","territorialSea","maritimeRights"].includes(kind)) continue;
        const max=kind==="point" || kind==="passes" ? (width<500?2:3) : kind==="frontier" && width>=500 ? 2 : 1;
        if((counts.get(kind)||0)>=max) continue;
        const huai=currentChapter.id==="song-jin" && kind==="frontier" && /淮河/.test(item.label || "");
        const songMove=currentChapter.id==="song-jin" && kind==="move";
        let name=labelAtScale(item,huai?"淮河界线":(width<500 && item.compactLabel) || item.shortLabel || item.name || item.label || lineKinds[kind]?.name);
        if(!name) continue;
        name=name.split(/[，；（(]/)[0];
        const size=width<500?11:12;
        const limit=width<500?13:20;
        if(songMove && width<500) name="宋廷南移";
        if(name.length>limit) name=name.slice(0,limit-1)+"…";
        const w=textWidth(name,size);
        const zhouMove=kind==="move" && /平王东迁/.test(name);
        const gulf=scene?.fullMap && currentChapter.id==="modern-sovereign-china" && currentMap.year==="contemporary" && kind==="maritimeRights";
        const important=huai || songMove || zhouMove || gulf || kind==="mountain" && name==="天山" || kind==="frontier" && item.fullLabel;
        const side=zhouMove?"south":
          huai?"north":gulf || currentChapter.id==="song-jin" && kind==="canal"?"east":item.labelSide;
        const near=[[8,-7],[8,16],[-w-8,-7],[-w-8,16],[-w/2,-12],[-w/2,23],[15,-24],[-w-16,27]];
        const extended=[[24,-22],[-w-24,-22],[23,25],[-w-23,25],[48,3],[-w-48,3],[48,-16],[-w-48,-16],
          [48,20],[-w-48,20],[64,1],[-w-64,1],[-w/2,-37],[-w/2,39]];
        const offsets=important ? [...preferredOffsets(near,side,size),...preferredOffsets(extended,side,size)] : preferredOffsets(near,side,size);
        const checks=alternates?.length ? [anchor,alternates[Math.floor(alternates.length/4)],alternates[Math.floor(alternates.length*.75)],alternates[0],alternates.at(-1)] : [anchor];
        for(const [x,y] of checks) {
          if(x<3 || x>width-3 || y<16 || y>height-5) continue;
          if(namedPlaces.some(p=>Math.hypot(p.x-x,p.y-y)<18 && name.startsWith(p.name))) continue;
          const pad=gulf?4:2;
          const placement=offsets.map(([dx,dy])=>[x+dx,y+dy])
            .map(([lx,ly])=>({lx,ly,box:[lx-pad,ly-size-pad,lx+w+pad,ly+pad+1]}))
            .find(({box})=>available(box,occupied,width,height));
          if(!placement) continue;
          if(important && Math.hypot(Math.max(placement.lx-x,x-placement.lx-w,0),placement.ly-y)>27) {
            const endX=Math.max(placement.lx,Math.min(placement.lx+w,x));
            add(labelGroup,"path",{class:"territory-label-leader",d:`M${x} ${y}L${endX} ${placement.ly-size/2}`});
          }
          const text=add(labelGroup,"text",{x:placement.lx,y:placement.ly,"font-size":size},name);
          if(gulf) {
            const {x,y,width,height}=text.getBBox();
            occupied.push([x-2,y-3,x+width+2,y+height+3]);
          }
          if(lineKinds[kind]) text.style.fill=lineKinds[kind].color;
          inspectable(text,info,false);occupied.push(placement.box);namedPlaces.push({name,x,y});counts.set(kind,(counts.get(kind)||0)+1);labelCount++;break;
        }
      }
    }

    function makeLayer(stages,basis,former) {
      const node=add(overlay,"g",{class:"territory-stage","data-stage":stages.map(s=>s.map.year).join("/"),opacity:0});
      const defs=add(node,"defs",{});
      const suffix=instanceId+"-"+(++layerSequence);
      const layer={node,labels:[],clips:[],basis,opacity:0};
      const occupied=[],namedPlaces=[];
      const focusObstacles=layoutCityAnchors(basis);
      const neighborGroups=[];
      const fills=add(node,"g",{});
      const oldOutline=add(node,"g",{});
      const linework=add(node,"g",{class:"territory-decoration"});
      const names=add(node,"g",{});
      const markers=add(node,"g",{class:"territory-decoration-markers"});
      if(scene?.guide) {
        const reserved=labelObstacles(basis.width,basis.height);
        const count=reserved.length;
        drawGuideCue(node,defs,basis,suffix,reserved);
        focusObstacles.push(...reserved.slice(count));
      }
      for(const [i,stage] of stages.entries()) {
        let panel=fills,labelPanel=names;
        if(stages.length===2) {
          const side=i===0?"first":"second";
          const id="territory-clip-"+suffix+"-"+side;
          const clip=add(defs,"clipPath",{id,clipPathUnits:"userSpaceOnUse"});
          const rect=add(clip,"rect",{});
          const mask="url(#"+id+")";
          panel=add(fills,"g",{"clip-path":mask,"data-wipe-side":side,"data-year":stage.map.year});
          labelPanel=add(names,"g",{"clip-path":mask,"data-label-side":side});
          layer.clips.push({rect,panel,labelPanel});
        }
        const ranges=stage.neighbors.outlines.map(feature=>({feature,path:drawNeighborRange(panel,feature,basis)}));
        const firstRange=ranges.find(({path})=>path?.classList.contains("territory-inspect-target"))?.path;
        firstRange?.setAttribute("tabindex","0");
        const content=stageContents(panel,labelPanel,stage.map,stage.shown,basis,focusObstacles);
        layer.labels.push(content.labels);
        const polityNames=[...content.labels.querySelectorAll(".territory-polity-name")];
        const namedIds=new Set(polityNames.map(label=>label.closest("[data-polity]")?.dataset.polity));
        const namedPolities=new Set(stage.shown.filter(polity=>namedIds.has(polity.id))
          .flatMap(polity=>[polity.name,polity.shortName,polity.compactLabel]).filter(Boolean).map(baseName));
        const candidates=stage.neighbors.points
          .filter(neighbor=>!namedPolities.has(baseName(neighbor.name)))
          .map(neighbor=>({...neighbor,year:stage.map.label}));
        const primary=[...panel.querySelectorAll(".territory-shape:not(.territory-guide-reference-shape) > path")];
        const neighbors=constrainNeighborLabels(candidates,ranges,primary);
        const anchored=neighbor=>neighbor.keepNearAnchor && !neighbor.reference;
        for(const neighbor of neighbors.filter(anchored)) {
          drawMapAnnotation(content.labels,neighbor,basis,content.used,"neighbor");
        }
        occupied.push(...content.used);
        neighborGroups.push({labels:content.labels,neighbors:neighbors.filter(item=>!anchored(item)),used:content.used,polityNames});
        if(!cityMarks.length) {
          for(const p of visiblePlaces(stage.map)) {
            const [x,y]=basis.xy([p.lon,p.lat]);
            namedPlaces.push({x,y,...p,name:p.name.split(/[（(]/)[0]});
          }
        }
      }
      if(former.length) drawFormer(oldOutline,former,stages[0].shown,basis);
      drawLocators(oldOutline,basis);
      const placedBefore=occupied.length;
      if(insetBox && scene.inset.anchorLabel && !scene.guide) {
        const anchors=add(names,"g",{class:"territory-labels"});
        drawMapAnnotation(anchors,{name:scene.inset.anchorLabel,coordinates:scene.inset.anchor},basis,occupied,"inset-anchor");
      }
      decorationContents(linework,markers,defs,basis,suffix,occupied,namedPlaces);
      for(const {labels,neighbors,used,polityNames} of neighborGroups) {
        const near=[...used,...occupied.slice(placedBefore)];
        if(neighbors.some(neighbor=>neighbor.fullOnly)) {
          for(const label of polityNames) {
            const {x,y,width,height}=label.getBBox();
            near.push([x-2,y-3,x+width+2,y+height+3]);
          }
        }
        let labeled=0;
        const contextual=neighbors.filter(neighbor=>!neighbor.reference);
        for(const neighbor of contextual) if(drawMapAnnotation(labels,neighbor,basis,near,"neighbor")) labeled++;
        drawOffscreenNeighbors(labels,contextual,basis,near,2-labeled);
        // Keep automatically placed names subordinate to the story and authored references.
        const budget=basis.width<500?6:16;
        let namesPlaced=0;
        for(const neighbor of neighbors.filter(neighbor=>neighbor.reference)) {
          if(namesPlaced===budget) break;
          if(drawMapAnnotation(labels,neighbor,basis,near,"neighbor")) namesPlaced++;
        }
      }
      return layer;
    }

    function wipeClips(layer,xform,cut) {
      if(!layer.clips.length || !camera) return;
      const {width,height}=camera;
      const split=width*cut/100;
      layer.clips.forEach(({rect,panel,labelPanel},i)=>{
        const left=i===0?0:split,span=i===0?split:width-split;
        rect.setAttribute("x",(left-xform.x)/xform.rx);
        rect.setAttribute("y",-xform.y/xform.ry);
        rect.setAttribute("width",span/xform.rx);
        rect.setAttribute("height",height/xform.ry);
        panel.setAttribute("visibility",span>0?"visible":"hidden");
        labelPanel.setAttribute("visibility",span>0?"visible":"hidden");
      });
    }

    function showSeam() {
      seam.setAttribute("visibility",compare && camera?"visible":"hidden");
      if(!compare || !camera) return;
      const x=camera.width*compare.position/100;
      for(const line of [seamEdge,seamInk]) {
        line.setAttribute("x1",x);line.setAttribute("x2",x);line.setAttribute("y2",camera.height);
      }
    }
    function setWipe(value) {
      if(!compare || !Number.isFinite(+value)) return;
      compare.position=Math.max(0,Math.min(100,+value));
      for(const layer of layers) if(layer.xform) wipeClips(layer,layer.xform,compare.position);
      showSeam();
      if(picked) clearPick();
    }

    function setOpacity(layer,value) {
      layer.opacity=value;
      layer.node.setAttribute("opacity",value.toFixed(4));
    }

    function position(next) {
      camera=next;
      const transform=`matrix(${next.xScale} 0 0 ${next.yScale} ${next.tx} ${next.ty})`;
      if(world.getAttribute("transform")!==transform) world.setAttribute("transform",transform);
      if(reference.childElementCount && reference.getAttribute("transform")!==transform) reference.setAttribute("transform",transform);
      for(const layer of layers) {
        const b=layer.basis,rx=next.xScale/b.xScale,ry=next.yScale/b.yScale;
        const x=next.tx-rx*b.tx,y=next.ty-ry*b.ty;
        layer.node.setAttribute("transform",`matrix(${rx} 0 0 ${ry} ${x} ${y})`);
        layer.xform={x,y,rx,ry};
        if(compare) wipeClips(layer,layer.xform,compare.position);
        // Labels were laid out at the destination scale. Fade them while far
        // from it instead of scaling city names to cover the entire screen.
        const mismatch=Math.max(Math.abs(Math.log(rx)),Math.abs(Math.log(ry)));
        for(const labels of layer.labels) labels.setAttribute("opacity",Math.min(1,Math.max(0,1.2-mismatch*2.5)));
      }
      showSeam();
      positionInset(next);
      positionCityAnchors(next);
      updateGuidePosition();
      if(coast.childElementCount) {
        const span=next.extent[2]-next.extent[0],range=next.extent;
        const nearEstuary=range[2]>109 && range[0]<118 && range[3]>19 && range[1]<26;
        const opacity=nearEstuary?Math.max(0,Math.min(1,(4-span)/1.5)):0;
        coast.setAttribute("display",opacity?"inline":"none");
        coast.setAttribute("opacity",opacity);
      }
    }

    function finish(target,layer) {
      for(const retiring of layers) if(retiring!==layer) retiring.node.remove();
      layers=[layer];
      setOpacity(layer,1);position(target);
      drawGrid(target,target.width,target.height);
      scaleBar(target,target.height,target.width);
      svg.classList.remove("territory-moving");
      frame=0;
    }

    function transition(start,target,nextLayer) {
      // Interrupted flights start from the current projected frame and visible
      // opacities. Tiny retiring layers can be dropped during fast scrubbing.
      const outgoing=layers.filter(layer=>layer!==nextLayer && layer.opacity>.015);
      for(const layer of layers) if(layer!==nextLayer && !outgoing.includes(layer)) layer.node.remove();
      const initial=outgoing.map(layer=>layer.opacity);
      for(const layer of outgoing) {
        layer.node.style.pointerEvents="none";
        layer.node.setAttribute("aria-hidden","true");
        layer.node.querySelector(".territory-guide-cue")?.setAttribute("display","none");
        layer.node.querySelectorAll("[tabindex]").forEach(n=>n.setAttribute("tabindex","-1"));
      }
      layers=[...outgoing,nextLayer];
      const width=target.width,height=target.height;
      const dx=target.centreLon-start.centreLon,dy=target.centreLat-start.centreLat;
      const distance=Math.hypot(dx,dy);
      const viewport=Math.max(width/start.xScale,width/target.xScale);
      const extra=Math.max(0,distance-viewport*.35);
      const duration=Math.min(950,430+Math.abs(Math.log(target.yScale/start.yScale))*75+distance*6);
      const blend=(a,b,t)=>a+(b-a)*t;
      const logScale=(a,b,t)=>a*Math.pow(b/a,t);
      const began=performance.now();
      const movingCamera=dx!==0 || dy!==0 || start.xScale!==target.xScale || start.yScale!==target.yScale || start.width!==width || start.height!==height;
      let gridDrawn=began;
      svg.classList.add("territory-moving");
      position(movingCamera?projection(start.centreLon,start.centreLat,start.xScale,start.yScale,width,height):target);
      drawGrid(camera,width,height);scaleBar(camera,height,width);
      function tick(now) {
        const fraction=Math.min(1,Math.max(0,(now-began)/duration));
        if(fraction>=1) {finish(target,nextLayer);return;}
        const t=fraction*fraction*(3-2*fraction);
        if(movingCamera) {
          const arc=extra*Math.sin(Math.PI*t)**2;
          const sx=width/(width/logScale(start.xScale,target.xScale,t)+arc);
          const sy=sx/logScale(start.xScale/start.yScale,target.xScale/target.yScale,t);
          position(projection(blend(start.centreLon,target.centreLon,t),blend(start.centreLat,target.centreLat,t),sx,sy,width,height));
          if(now-gridDrawn>88) {
            drawGrid(camera,width,height);scaleBar(camera,height,width);gridDrawn=now;
          }
        }
        outgoing.forEach((layer,i)=>setOpacity(layer,initial[i]*(1-t)));
        setOpacity(nextLayer,t);
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }

    function render(allowMotion) {
      cancelAnimationFrame(frame);frame=0;
      if(!currentMap) return;
      setCityAnchors();
      // The legend takes up space in the same flex column as the map. Lay it
      // out first so its new height does not interrupt a flight one frame later.
      const maps=compare?[compare.firstMap,compare.secondMap]:[currentMap];
      const stages=maps.map(map=>{
        const polities=map.image?[]:resolvePolities(map).filter(p=>p.features.length);
        const shown=scene?.showNeighbors===undefined?polities:polities.filter(polity=>!polity.contextOnly);
        return {map,shown,neighbors:neighboringContext(map,polities)};
      });
      const legendPolities=[...new Map(stages.flatMap(s=>s.shown.filter(p=>!p.legendHidden)).map(p=>[p.key,p])).values()];
      const former=earlierRings(stages[0].shown);
      const hasNeighbors=stages.some(({neighbors})=>neighbors.points.length || neighbors.outlines.length);
      const symbols=decorationSymbols(maps,former.length>0,hasNeighbors),symbolKey=symbols.join("|");
      if(!currentMap.image && (lastLegendKey!==legendKey || lastSymbolKey!==symbolKey || legendDetails!==lastLegendDetails)) {
        drawLegend(legendPolities,maps,symbols);lastLegendKey=legendKey;lastSymbolKey=symbolKey;
      }
      const width=svg.clientWidth,height=svg.clientHeight;
      if(!width || !height) return;
      seenWidth=width;seenHeight=height;
      const viewBox=`0 0 ${width} ${height}`;
      if(svg.getAttribute("viewBox")!==viewBox) svg.setAttribute("viewBox",viewBox);
      backdrop.setAttribute("fill",scene?.eraRail && !currentMap.image?"#b8ccca":"#eeeadd");
      if(currentMap.image) {
        world.remove();
        overlay.replaceChildren();grid.replaceChildren();instruments.replaceChildren();reference.replaceChildren();modernReference=undefined;
        insetBox=null;drawInset(stages);
        layers=[];camera=null;showSeam();updateGuidePosition();
        drawHistoricalPlate(currentMap.image,width,height);return;
      }
      plate.replaceChildren();
      if(world.parentNode!==svg) backdrop.after(world);
      if(scene) svg.insertBefore(grid,instruments);
      else svg.insertBefore(grid,overlay);
      const href=(currentChapter.assetBase || "")+"territory-asia.webp";
      if(base.getAttribute("href")!==href) base.setAttribute("href",href);
      if(currentChapter.detailCoast || viewport?.factor>1) prepareCoast();
      const target=stageProjection(width,height);
      prepareReference();
      const rect=svg.getBoundingClientRect();
      insetBox=measureInset(target);
      fitEraOverlay(rect);
      drawInset(stages);
      occupiedControls=[hud,scene?.layerControl?.querySelector("summary"),scene?.zoomControls,scene?.eraRail,scene?.eraToggle].filter(Boolean).map(element=>element.getBoundingClientRect())
        .filter(box=>box.width && box.height && box.left>=rect.left && box.top>=rect.top)
        .map(box=>[box.left-rect.left-4,box.top-rect.top-4,box.right-rect.left+4,box.bottom-rect.top+4]);
      if(insetBox) {
        const {x,y,width,height}=insetBox;
        occupiedControls.push([x-5,y-5,x+width+5,y+height+5]);
      }
      title.textContent=compare?("左图 "+maps[0].label+"，右图 "+maps[1].label):(currentMap.label+(currentMap.controlZones?.length?" · 势力核心分布":legendPolities.length?" · 政权分布":currentMap.zones?.length?" · 早期邦国分布示意":" · 地点分布"));
      desc.textContent=stages.map(({map,shown})=>map.label+"："+[...shown.map(p=>p.name),...(map.controlZones || []).map(zone=>zone.name),...(map.places || []).filter(visibleAtScale).map(p=>p.name)].join("、")).join("。");
      const layer=makeLayer(stages,target,former);
      layers.push(layer);
      highlight(highlighted);
      if(allowMotion && animated && camera && !motion.matches && !document.hidden) transition(camera,target,layer);
      else finish(target,layer);
    }

    const observeSize=new ResizeObserver(()=>{
      window.clearTimeout(resizeTimer);
      if(svg.clientWidth===seenWidth && svg.clientHeight===seenHeight) return;
      // Toolbar and legend changes can resize the canvas in the same layout.
      // Resize against the current map after the container settles.
      resizeTimer=window.setTimeout(()=>{
        if(svg.clientWidth!==seenWidth || svg.clientHeight!==seenHeight) render(false);
      },100);
    });
    observeSize.observe(svg.closest(".stage-canvas") || svg);
    motion.addEventListener("change",()=>{if(motion.matches && frame) render(false);});
    function setViewport(next,preview,animate) {
      viewport=next;
      if(preview && camera && !frame) {
        const target=stageProjection(camera.width,camera.height);
        position(target);
        drawGrid(target,target.width,target.height);
        scaleBar(target,target.height,target.width);
      } else {
        clearPick();
        render(animate);
      }
    }
    function draw(chapter,stageKey,options) {
      clearPick();
      currentChapter=chapter;
      const stage=stageKey==="before"?0:stageKey==="after"?1:stageKey;
      const sourceMap=chapter.maps[stage];
      if(!sourceMap) return;
      animated=options?.animate===true;
      scene=options?.scene || null;
      viewport=options?.viewport;
      onGuidePosition=options?.onGuidePosition;
      hud=options?.hud || null;
      legendDetails=options?.legendDetails || null;
      svg.classList.toggle("territory-story-map",Boolean(scene));
      const forView=raw=>animated && raw.mainMap?{...raw,...raw.mainMap,image:null}:raw;
      currentMap=forView(sourceMap);
      const previousCompare=compare;
      compare=null;
      const pair=options?.compare;
      if(animated && pair && chapter.maps[pair.first] && chapter.maps[pair.second] && pair.first!==pair.second) {
        const firstMap=forView(chapter.maps[pair.first]),secondMap=forView(chapter.maps[pair.second]);
        if(!firstMap.image && !secondMap.image) {
          compare={firstMap,secondMap,afterMap:pair.first<pair.second?secondMap:firstMap,
            position:Number.isFinite(+pair.position)?Math.max(0,Math.min(100,+pair.position)):50};
        }
      }
      decoration=options?.decoration || null;
      onInspect=animated && typeof options?.onInspect==="function"?options.onInspect:null;
      svg.setAttribute("role",onInspect || scene?.cities?"group":"img");
      legendKey=compare || (animated && sourceMap.mainMap?sourceMap.mainMap:sourceMap);
      highlighted=null;
      render(Boolean(previousCompare)===Boolean(compare));
    }
    return {draw,setWipe,setGuideFrame,setViewport,guideViewport};
  }
  window.drawTerritoryMap=(chapter,stageKey=0,svg=document.getElementById("territory-map"),legend=document.getElementById("territory-legend"),options)=>{
    if(!svg || !legend) return;
    if(!instances.has(svg)) instances.set(svg,createRenderer(svg,legend));
    instances.get(svg).draw(chapter,stageKey,options);
  };
  window.setTerritoryWipe=(svg,position)=>instances.get(svg)?.setWipe(position);
  window.setTerritoryGuideFrame=(svg,index)=>instances.get(svg)?.setGuideFrame(index);
  window.setTerritoryViewport=(svg,viewport,preview,animate)=>instances.get(svg)?.setViewport(viewport,preview,animate);
  window.getTerritoryGuideViewport=svg=>instances.get(svg)?.guideViewport();
})();
