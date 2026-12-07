import {modernPlaces} from "./tour-modern-places.mjs";

const ocean = "http://www.w3.org/2000/svg";
const svg = (root,tag,attributes) => {
  const element = document.createElementNS(ocean,tag);
  for (const [key,value] of Object.entries(attributes)) element.setAttribute(key,value);
  root.append(element);
  return element;
};
const intersects = (a,b) => a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1];
const format = value => Number(value.toFixed(4));
const geometry = outline => outline.map(({coordinates,closed}) =>
  coordinates.map(([x,y],i)=>(i?"L":"M")+x+","+(-y)).join("")+(closed?"Z":"")).join("");

export function referenceMap({layer,locator,stage,legend,modernOutline}) {
  const d = geometry(modernOutline);
  const outline = svg(layer,"g",{class:"tour-present-outline"});
  svg(outline,"path",{class:"tour-present-halo",d});
  svg(outline,"path",{class:"tour-present-edge",d});
  const names = svg(layer,"g",{class:"tour-present-names"});
  const labels = modernPlaces.map(([name,lon,lat,tier]) => {
    const mark = svg(names,"g",{class:"tour-present-place",visibility:"hidden"});
    svg(mark,"circle",{r:1.7});
    const text = svg(mark,"text",{x:5,y:3});
    text.textContent = name;
    return {coords:[lon,lat],mark,tier,span:[...name].length*12+10};
  });
  const mini = locator.querySelector("svg");
  const drawing = svg(mini,"g",{class:"tour-locator-geography"});
  svg(drawing,"path",{class:"tour-locator-land",d,"fill-rule":"evenodd"});
  const historic = svg(drawing,"g",{class:"tour-locator-historic"});
  svg(drawing,"path",{class:"tour-locator-modern-edge",d});
  const viewport = svg(drawing,"rect",{class:"tour-locator-frame"});
  const pinpoint = svg(drawing,"circle",{class:"tour-locator-pin",r:.85});
  let oldLayer, oldContext, oldContextStatus, oldShow, oldLegend, full, cityLabelMask, lastRead, blocked = [], valid = [];

  function updateExtent(atlas,matrix,bounds) {
    const atlasLayer = [...atlas.querySelectorAll(".territory-stage")].at(-1);
    const context = stage.querySelector(".tour-spring-zones");
    const overrides = context?.getAttribute("visibility") === "hidden"
      ? [] : [...context?.querySelectorAll("path.tour-spring-zone") || []];
    const status = overrides.map(node=>node.getAttribute("class").replace(/ ?is-mentioned/g,"")).join("|");
    const revealAtlas = stage.dataset.physicalMap !== "true";
    const policyChanged = oldShow !== revealAtlas;
    if (oldLayer === atlasLayer && oldContext === context && oldContextStatus === status && !policyChanged) return;
    oldLayer = atlasLayer;
    oldContext = context;
    oldContextStatus = status;
    oldShow = revealAtlas;
    const paths = revealAtlas
      ? [...atlasLayer?.querySelectorAll(".territory-shape:not(.territory-guide-reference-shape) > path") || []]
      : [];
    const view = matrix.inverse();
    const layerTransforms = new Map();
    historic.replaceChildren();
    const items = new Map();
    function key(name,color) { if(name && !items.has(name)) items.set(name,color); }
    for (const path of paths) {
      const owner = path.parentNode;
      const basis = owner.parentNode;
      if (!layerTransforms.has(basis)) {
        const projection = path.getCTM();
        if (!projection) continue;
        const m = view.multiply(projection);
        layerTransforms.set(basis,`matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].map(format).join(" ")})`);
      }
      const name = owner.querySelector("title")?.textContent.split(" · ")[0];
      const fill = path.getAttribute("fill");
      key(name,fill);
      svg(historic,"path",{d:path.getAttribute("d"),fill,
        transform:layerTransforms.get(basis),"fill-rule":"evenodd"});
    }
    for (const path of overrides) {
      const former = path.classList.contains("is-context-outline");
      if (path.classList.contains("is-context-hidden") && !former) continue;
      const fill = path.getAttribute("fill");
      const label = stage.querySelector(`.tour-map-reference[data-place="${path.dataset.place}"] text`);
      if (!former) key(label?.textContent,fill);
      svg(historic,"path",{d:path.getAttribute("d"),fill:former?"none":fill,stroke:fill,
        class:former?"tour-locator-former":"","fill-rule":"evenodd"});
    }
    const signature = [...items].join("|");
    if(oldLegend!==signature){
      oldLegend=signature;
      legend.replaceChildren(...[...items].map(([name,color])=>{
        const li=document.createElement("li");
        const swatch=document.createElement("i");
        swatch.style.backgroundColor=color;
        li.append(swatch,name);
        return li;
      }));
      legend.hidden=!items.size;
    }
    locator.dataset.historical = String(historic.childElementCount > 0);
    locator.querySelector("span").textContent = historic.childElementCount ? "疆域与本幕" : "全局定位";
    locator.hidden = false;
    lastRead = null;
    if (full !== bounds) {
      full = bounds;
      const [west,south,east,north] = bounds;
      mini.setAttribute("viewBox",`${west-2} ${-north-2} ${east-west+4} ${north-south+4}`);
    }
  }

  function landmarks(matrix,width,height,project) {
    if (names.style.display === "none") return;
    const group = stage.querySelector(".tour-canvas");
    const canvas = group.getBoundingClientRect();
    // Re-measure cards and dominant historical labels only when their content
    // changes or a camera move is in progress. Soft modern labels yield to them.
    const score = Math.abs(matrix.d);
    const now = performance.now();
    if (!lastRead || now-lastRead>120) {
      lastRead=now;
      blocked = [...group.querySelectorAll(
        ".tour-map-controls,.tour-era-rail,.tour-map-note,.tour-map-guide,.tour-map-beats,.tour-locator,.tour-subtitle,.tour-float,.tour-scene-focus-card,.tour-scene-point text,.tour-route-direction,.tour-reference-label,.territory-polity-name,.territory-place-name"
      )].flatMap(node => {
        if (!node.getClientRects().length || getComputedStyle(node).visibility === "hidden") return [];
        const rect=node.getBoundingClientRect();
        if (!rect.width||!rect.height) return [];
        return [[rect.left-canvas.left-6,rect.top-canvas.top-4,rect.right-canvas.left+6,rect.bottom-canvas.top+4]];
      });
    }
    const used = [...blocked];
    const cap = width<550 ? (score<11 ? 12 : 15) : score<10 ? 22 : 32;
    let count=0;
    for(const row of labels){
      const [x,y]=project(row.coords);
      const box=[x-4,y-11,x+row.span,y+9];
      const allowed = count<cap && (row.tier===1||score>=8) && x>15 && y>38 && box[2]<width-9 && y<height-25 &&
        !used.some(other=>intersects(box,other));
      if (row.visible!==allowed) {
        row.visible=allowed;
        row.mark.setAttribute("visibility", allowed?"visible":"hidden");
      }
      if(allowed){
        row.mark.setAttribute("transform",`translate(${format(x)} ${format(y)})`);
        used.push([x-19,y-15,box[2]+9,y+15]);
        count++;
      }
    }
  }

  return {
    showCities(show) {
      cityLabelMask=show;
      names.style.display=show?"":"none";
    },
    update(atlas,matrix,width,height,project,bounds) {
      if (!atlas || !matrix.a || !matrix.d || !bounds || !width || !height) return;
      const transform = `matrix(${matrix.a} 0 0 ${matrix.d} ${matrix.e} ${matrix.f})`;
      outline.setAttribute("transform",transform);
      layer.setAttribute("viewBox",`0 0 ${width} ${height}`);
      updateExtent(atlas,matrix,bounds);
      if(cityLabelMask!==false) landmarks(matrix,width,height,project);
      const [west,south,east,north]=bounds;
      const left=Math.max(west,-matrix.e/matrix.a), top=Math.max(-north,-matrix.f/matrix.d);
      const right=Math.min(east,(width-matrix.e)/matrix.a), bottom=Math.min(-south,(height-matrix.f)/matrix.d);
      const clipped = right<=left || bottom<=top;
      viewport.toggleAttribute("hidden",clipped);
      if(clipped) { pinpoint.setAttribute("display","none"); return; }
      for(const [key,value] of Object.entries({x:left,y:top,width:right-left,height:bottom-top}))
        viewport.setAttribute(key,format(value));
      pinpoint.setAttribute("cx",format((left+right)/2));
      pinpoint.setAttribute("cy",format((top+bottom)/2));
      pinpoint.setAttribute("display",right-left<6||bottom-top<4?"":"none");
    },
  };
}
