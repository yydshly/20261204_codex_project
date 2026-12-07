const gap = 6;
const labelHeight = 30;

const overlap = (a,b) => a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
const distance = (a,b) => (a.x-b.x)**2+(a.y-b.y)**2;

function groupPins(pins,radius,separateEdges) {
  const groups = [];
  for (const pin of pins) {
    const {x,y} = pin.position;
    const group = (!separateEdges || !pin.edge) && groups.find(other=>
      (!separateEdges || !other.edge) && distance({x,y},other)<radius**2);
    if (group) group.pins.push(pin);
    else groups.push({x,y,edge:pin.edge,pins:[pin]});
  }
  return groups;
}

const rankedPlacement = (choices,group) => choices.reduce((best,box)=>{
  const middle = {x:box.x+box.w/2,y:box.y+box.h/2};
  return !best || distance(middle,group)<best.distance ? {box,distance:distance(middle,group)} : best;
},null)?.box;

export function catalogLayout(pins,width,height,describe) {
  const compact = width < 550;
  const w = compact ? 88 : 104, h = labelHeight;
  const margin = 7, top = 49, bottom = height-62;
  const reserved = [{x:width-131,y:height-134,w:131,h:134}];
  const inMap = box => box.x >= margin && box.y >= top && box.x+box.w <= width-margin &&
    box.y+box.h <= bottom && !reserved.some(cover=>overlap(box,cover));
  const cells = [];
  const columns = Math.max(1,Math.floor((width-2*margin+gap)/(w+gap)));
  const cellLeft = (width-columns*(w+gap)+gap)/2;
  for (let y=top; y+h<=bottom; y+=h+gap) {
    for (let i=0; i<columns; i++) {
      const cell = {x:cellLeft+i*(w+gap),y,w,h};
      if (inMap(cell)) cells.push(cell);
    }
  }
  if (!cells.length) {
    const narrow = Math.min(w,Math.max(1,width-2*margin));
    cells.push({x:(width-narrow)/2,y:(height-h)/2,w:narrow,h});
  }

  const separateEdges = cells.length>pins.filter(pin=>pin.edge).length;
  let radius = 34;
  let groups = groupPins(pins,radius,separateEdges);
  while (groups.length>cells.length) {
    radius *= 1.4;
    groups = groupPins(pins,radius,separateEdges);
  }
  for (const group of groups) group.label = describe(group,compact);
  const ordered = groups.sort((a,b)=>b.pins.length-a.pins.length || a.y-b.y || a.x-b.x);
  const used = [];
  for (const group of ordered) {
    const {x,y} = group;
    const w = group.label.width;
    const options = [];
    for (const offset of [5,24,48,76,110,154]) {
      for (const [dx,dy] of [[offset,-h/2],[-w-offset,-h/2],[-w/2,offset],[-w/2,-h-offset],
        [offset,offset],[-w-offset,offset],[offset,-h-offset],[-w-offset,-h-offset]]) {
        const box = {x:x+dx,y:y+dy,w,h};
        if (inMap(box) && !used.some(other=>overlap(box,{x:other.x-2,y:other.y-2,w:other.w+4,h:other.h+4}))) {
          options.push(box);
        }
      }
    }
    const aligned = {x:x-15,y:y-h/2,w,h};
    group.box = inMap(aligned) && !used.some(other=>overlap(aligned,other))
      ? aligned : rankedPlacement(options,group);
    if (!group.box) break;
    used.push(group.box);
  }
  if (used.length!==ordered.length) {
    const available = [...cells];
    for (const group of ordered) {
      const slot = rankedPlacement(available,group);
      available.splice(available.indexOf(slot),1);
      const w = Math.min(slot.w,group.label.width);
      const x = Math.max(slot.x,Math.min(slot.x+slot.w-w,group.x-w/2));
      group.box = {...slot,w,x};
    }
  }
  return {groups:ordered,compact};
}
