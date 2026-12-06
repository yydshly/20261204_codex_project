const fullView = {factor:1,x:0,y:0};
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));

export function mapControls({surface, toolbar, projection, bounds, draw, onExplore}) {
  const minus = toolbar.querySelector("[data-map-control=out]");
  const plus = toolbar.querySelector("[data-map-control=in]");
  const reset = toolbar.querySelector("[data-map-control=reset]");
  const level = toolbar.querySelector("output");
  let automatic = fullView, manual, startFactor, drag, timer, suppressClick = false;

  function update() {
    const scale = manual ? manual.factor / startFactor : 1;
    level.value = Number(scale.toFixed(2)) + "×";
    minus.disabled = scale <= .65 + .001;
    plus.disabled = scale >= 4 - .001;
    reset.disabled = !manual;
    surface.classList.toggle("is-map-adjusted", Boolean(manual));
  }

  function render(preview = true) {
    const view = manual || automatic;
    // The shared renderer treats exactly 1× as its centered default.
    draw(view.factor === 1 && (view.x || view.y) ? {...view,factor:1.000001} : view, preview);
  }

  function begin() {
    if (manual) return;
    startFactor = automatic.factor;
    manual = {...automatic};
    onExplore();
  }

  function travelLimits() {
    const matrix = projection();
    const extent = bounds();
    const {clientWidth:width,clientHeight:height} = surface;
    if (!matrix?.a || !matrix.d || !extent || !width || !height) return null;
    const {factor,x,y} = manual || automatic;
    const [west,south,east,north] = extent;
    return [
      [(width*(.5+x)-matrix.e)/matrix.a, matrix.a/(factor*width), west, east],
      [(height*(.5+y)-matrix.f)/matrix.d, matrix.d/(factor*height), -north, -south],
    ];
  }

  function setView(view, limits, preview) {
    const offset = (value, [mid,unit,low,high]) => {
      const scale = unit * view.factor;
      const half = .5 / scale;
      const edges = [low+half,high-half];
      return (mid - clamp(mid-value/scale,Math.min(...edges),Math.max(...edges))) * scale;
    };
    clearTimeout(timer);
    manual = {factor:view.factor,x:offset(view.x,limits[0]),y:offset(view.y,limits[1])};
    update();
    render(preview);
  }

  function zoom(multiplier, anchorX = 0, anchorY = 0, preview = false) {
    const limits = travelLimits();
    if (!limits) return;
    const from = manual || automatic;
    const basis = startFactor || from.factor;
    const factor = clamp(from.factor * multiplier, basis * .65, basis * 4);
    if (factor === from.factor) return;
    begin();
    const ratio = factor / from.factor;
    setView({factor,x:from.x*ratio+(1-ratio)*anchorX,y:from.y*ratio+(1-ratio)*anchorY},limits,preview);
    if (preview) timer = setTimeout(() => render(false), 140);
  }

  function clear() {
    const adjusted = Boolean(manual);
    clearTimeout(timer);
    if (drag && surface.hasPointerCapture(drag.id)) surface.releasePointerCapture(drag.id);
    drag = manual = startFactor = undefined;
    surface.classList.remove("is-map-dragging");
    update();
    return adjusted;
  }

  function recenter() {
    if (!manual) return;
    clear();
    render(false);
  }

  minus.addEventListener("click",()=>zoom(1/1.35));
  plus.addEventListener("click",()=>zoom(1.35));
  reset.addEventListener("click",recenter);
  surface.addEventListener("wheel",event => {
    if (!event.ctrlKey || !event.cancelable || !event.deltaY || toolbar.hidden) return;
    event.preventDefault();
    const box = surface.getBoundingClientRect();
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.height : 1;
    zoom(Math.exp(-event.deltaY*unit*.002),(event.clientX-box.left)/box.width-.5,
      (event.clientY-box.top)/box.height-.5,true);
  },{passive:false});

  surface.addEventListener("pointerdown",event => {
    suppressClick = false;
    if (toolbar.hidden || !event.isPrimary || event.button !== 0 || event.pointerType === "touch") return;
    drag = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  surface.addEventListener("pointermove",event => {
    if (drag?.id !== event.pointerId) return;
    const x = event.clientX - drag.x, y = event.clientY - drag.y;
    if (!drag.view) {
      if (Math.hypot(x,y) < 5) return;
      drag.limits = travelLimits();
      if (!drag.limits) return;
      begin();
      drag.view = manual;
      suppressClick = true;
      surface.setPointerCapture(event.pointerId);
      surface.classList.add("is-map-dragging");
    }
    setView({...drag.view,x:drag.view.x+x/surface.clientWidth,y:drag.view.y+y/surface.clientHeight},drag.limits,true);
  });
  function end(event) {
    if (drag?.id !== event.pointerId) return;
    const moved = Boolean(drag.view);
    drag = undefined;
    surface.classList.remove("is-map-dragging");
    if (moved) render(false);
  }
  for (const type of ["pointerup","pointercancel","lostpointercapture","pointerleave"]) {
    surface.addEventListener(type,end);
  }
  surface.addEventListener("click",event => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.stopImmediatePropagation();
  },true);

  surface.addEventListener("keydown",event => {
    if (event.target !== surface || toolbar.hidden || event.ctrlKey || event.metaKey || event.altKey) return;
    const {key} = event;
    const move = {ArrowLeft:[.1,0],ArrowRight:[-.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[key];
    if (key === "0" || key === "Escape") recenter();
    else if (["+", "=", "-"].includes(key)) zoom(key === "-" ? 1/1.35 : 1.35);
    else if (move) {
      const limits = travelLimits();
      if (!limits) return;
      begin();
      setView({...manual,x:manual.x+move[0],y:manual.y+move[1]},limits,false);
    } else return;
    event.preventDefault();
  });

  return {
    clear,
    setAutomatic(view, {redraw = false, alreadyDrawn = false} = {}) {
      automatic = view || fullView;
      if (alreadyDrawn && !view && !manual) return;
      if (redraw || !manual) render();
    },
  };
}
