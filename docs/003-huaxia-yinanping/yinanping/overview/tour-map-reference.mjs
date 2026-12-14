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

const shortName = text => text.trim().split(/[ ·（(]/u,1)[0].replace(/^北平$/u,"北京");

export function referenceMap({layer,locator,stage,legend,modernOutline,avoidAtlasLabels=false}) {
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
    return {coords:[lon,lat],name,mark,text,tier,span:[...name].length*11+3};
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

  function mapLabels(group) {
    const canvas = group.getBoundingClientRect();
    const bounds = [0,0,canvas.width,canvas.height];
    function boxFor(element) {
      if (!element.getClientRects().length || getComputedStyle(element).visibility === "hidden") return null;
      const rect = element.getBoundingClientRect();
      const box = [rect.left-canvas.left-3,rect.top-canvas.top-2,rect.right-canvas.left+3,rect.bottom-canvas.top+2];
      return rect.width && rect.height && intersects(box,bounds) ? box : null;
    }
    const covers = group.querySelectorAll(
      ".tour-map-controls,.tour-era-rail,.tour-map-note,.tour-map-guide,.tour-map-beats,.tour-locator,.tour-subtitle,.tour-float," +
      ".tour-scene-focus-card,.tour-scene-focus-pin,.tour-scene-bulb,.tour-scene-point text,.tour-route-direction,.tour-reference-label," +
      ".tour-marker[aria-hidden=false] .tour-dot,.tour-catalog-pin-paper,.tour-catalog-pin-name");
    const occupied = [...covers].map(boxFor).filter(Boolean);
    const shownNames = [...covers].filter(element=>element.matches(".tour-scene-point text,.tour-reference-label"))
      .flatMap(element=>{
        const box=boxFor(element);
        return box ? [{name:shortName(element.textContent),box}] : [];
      });
    const selectors = [".territory-polity-name",".territory-place-name",".territory-detail-labels text"];
    const historical = selectors.flatMap(selector=>[...group.querySelectorAll(".territory-embed-live "+selector)]);
    if (avoidAtlasLabels) {
      for (const element of historical) {
        element.classList.remove("tour-label-collision");
        element.style.removeProperty("translate");
      }
      const namedDots = [...group.querySelectorAll(".territory-embed-live :is(.territory-place-dot,.territory-detail-point path)")]
        .map(boxFor).filter(Boolean);
      const placements = [];
      for (const [element,box] of historical.map(element=>[element,boxFor(element)])) {
        if (!box) continue;
        const polity = element.matches(".territory-polity-name");
        const name = shortName(element.textContent);
        const repeats = shownNames.some(other=>other.name===name &&
          intersects([box[0]-22,box[1]-16,box[2]+22,box[3]+16],other.box));
        const offsets = polity ? [[0,0]] : [[0,0],[0,-13],[0,13],[-12,0],[12,0],[-11,-15],[11,15]];
        const placement = !repeats && offsets.map(([dx,dy])=>({
          dx,dy,box:[box[0]+dx,box[1]+dy,box[2]+dx,box[3]+dy],
        })).find(({box:proposed})=>
          proposed[0]>3 && proposed[1]>3 && proposed[2]<bounds[2]-3 && proposed[3]<bounds[3]-4 &&
          !occupied.some(other=>intersects(proposed,other)) &&
          (polity || !namedDots.some(other=>intersects(proposed,other))));
        if (!placement) {
          placements.push({element,hidden:true});
          continue;
        }
        const {dx,dy,box:placed} = placement;
        if (dx || dy) {
          const transform = element.getScreenCTM();
          if (transform?.a && transform.d) placements.push({element,translate:(dx/transform.a)+"px "+(dy/transform.d)+"px"});
        }
        occupied.push(placed);
        shownNames.push({name,box:placed});
      }
      for (const {element,hidden,translate} of placements) {
        if (hidden) element.classList.add("tour-label-collision");
        if (translate) element.style.translate = translate;
      }
    } else {
      for (const element of historical) {
        const box=boxFor(element);
        if (box) occupied.push(box);
      }
    }
    blocked = occupied;
    valid = shownNames;
  }

  function landmarks(width,height,project,score) {
    const used = [...blocked];
    const cap = width<550 ? (score<11 ? 12 : 15) : score<10 ? 22 : 32;
    let count=0;
    for (const row of labels) {
      const [x,y] = project(row.coords);
      let position;
      const duplicate = valid.some(({name,box})=>name===row.name &&
        x>=box[0]-38 && x<=box[2]+38 && y>=box[1]-27 && y<=box[3]+27);
      if (!duplicate && count<cap && (row.tier===1 || score>=8) && x>9 && x<width-9 && y>39 && y<height-21) {
        const options = [[6,3],[-row.span-4,3],[6,-8],[6,15],[-row.span-4,-8],[-row.span-4,15]];
        for (const [dx,dy] of options) {
          const box = [x+dx-2,y+dy-11,x+dx+row.span,y+dy+4];
          if (box[0]<7 || box[2]>width-7 || box[1]<39 || box[3]>height-18 ||
              used.some(other=>intersects(box,other))) continue;
          used.push(box);
          position=[dx,dy];
          break;
        }
      }
      row.mark.setAttribute("visibility",position?"visible":"hidden");
      if (position) {
        const [dx,dy]=position;
        row.mark.setAttribute("transform",`translate(${format(x)} ${format(y)})`);
        row.text.setAttribute("x",dx);
        row.text.setAttribute("y",dy);
        count++;
      }
    }
  }

  return {
    invalidateLabels() { lastRead = null; },
    showCities(show) {
      cityLabelMask=show;
      names.style.display=show?"":"none";
      lastRead = null;
    },
    update(atlas,matrix,width,height,project,bounds) {
      if (!atlas || !matrix.a || !matrix.d || !bounds || !width || !height) return;
      const transform = `matrix(${matrix.a} 0 0 ${matrix.d} ${matrix.e} ${matrix.f})`;
      outline.setAttribute("transform",transform);
      layer.setAttribute("viewBox",`0 0 ${width} ${height}`);
      updateExtent(atlas,matrix,bounds);
      if ((!lastRead || performance.now()-lastRead>90) && (avoidAtlasLabels || cityLabelMask!==false)) {
        mapLabels(stage.querySelector(".tour-canvas"));
        lastRead=performance.now();
      }
      if (cityLabelMask!==false) landmarks(width,height,project,Math.abs(matrix.d));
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
