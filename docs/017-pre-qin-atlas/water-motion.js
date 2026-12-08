window.makePreQinWaterMotion = (layer, xy, scale) => {
  const ns = "http://www.w3.org/2000/svg";
  let previous, arrows = [];
  function add(type, attributes) {
    const element = document.createElementNS(ns,type);
    for (const [key,value] of Object.entries(attributes)) element.setAttribute(key,value);
    layer.append(element);
    return element;
  }

  return (key, flows, progress) => {
    if (key !== previous) {
      previous = key;
      layer.replaceChildren();
      arrows = flows.map(({id,points,ink},index) => {
        const d = "M"+points.map(point => xy(point).map(value => value.toFixed(1)).join(",")).join("L");
        const trail = add("path",{class:"prologue-flow-trail",d,pathLength:1,stroke:ink});
        const arrow = add("path",{class:"prologue-flow-head",fill:ink,d:"M-9 -6L7 0L-9 6L-5 0Z",
          "data-moving-river":id,"data-run":index});
        return {trail,arrow,length:trail.getTotalLength()};
      });
    }
    for (const {trail,arrow,length} of arrows) {
      const distance = length*progress;
      const point = trail.getPointAtLength(distance), tangent = scale*4;
      const before = trail.getPointAtLength(Math.max(0,distance-tangent));
      const after = trail.getPointAtLength(Math.min(length,distance+tangent));
      const heading = Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
      trail.setAttribute("stroke-dasharray",`${progress} 1`);
      arrow.setAttribute("transform",`translate(${point.x} ${point.y}) rotate(${heading}) scale(${scale})`);
    }
  };
};
