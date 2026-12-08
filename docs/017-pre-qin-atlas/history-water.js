window.makePreQinHistoryWater = (add,path) => {
  const {waters,mainRivers,flowPaths} = window.PRE_QIN_RIVER_GEOMETRY;
  const notes = window.PRE_QIN_HISTORY_WATER;
  const cache = new Map();

  function nearest([x,y], lines) {
    let best;
    for (const line of lines) {
      for (let i=1;i<line.length;i++) {
        const [a,b] = line[i-1], [c,d] = line[i];
        const dx = (c-a)*.83, dy = d-b;
        const square = dx*dx+dy*dy;
        if (!square) continue;
        const step = Math.max(0,Math.min(1,((x-a)*.83*dx+(y-b)*dy)/square));
        const point = [a+(c-a)*step,b+dy*step];
        const distance = Math.hypot((point[0]-x)*.83,point[1]-y);
        if (!best || distance < best.distance) best = {line,index:i,point,distance};
      }
    }
    return best;
  }

  function localReach({line,index}) {
    const limit = .9;
    const expand = (start,direction) => {
      let size = 0, at = start;
      while (at+direction >= 0 && at+direction < line.length && size < limit) {
        const [a,b] = line[at], [x,y] = line[at+direction];
        size += Math.hypot((x-a)*.83,y-b);
        at += direction;
      }
      return at;
    };
    return line.slice(expand(index-1,-1),expand(index,1)+1);
  }

  function context(event,beat) {
    const note = notes.get(event.id);
    const stage = note?.beats?.[beat];
    const key = stage ? `${event.id}/${beat}` : event.id;
    if (cache.has(key)) return cache.get(key);
    let detail = stage ? {...note,...stage} : note;
    if (!detail) {
      const nearby = Object.entries(waters).map(([id,{paths}]) => ({id,near:nearest(event.point,paths)}))
        .filter(({near}) => near && near.distance < .45).sort((a,b) => a.near.distance-b.near.distance)[0];
      if (nearby) detail = {rivers:[nearby.id],cue:0,reference:true,note:"地图以现代河道帮助定位这处史事。"};
    }
    if (!detail) {
      cache.set(key,null);
      return null;
    }
    const ids = detail.rivers.filter(id => waters[id]?.paths.length);
    const primary = waters[ids[0]];
    const lines = flowPaths[ids[0]]?.map(([,points]) => points) ?? primary?.paths ?? [];
    const near = nearest(detail.point ?? event.point,lines);
    const result = near ? {...detail,ids,near:near.distance < 1.25 ? near.point : null,
      flows:primary.lake || event.proof === "legend" ? [] : [{id:ids[0],ink:primary.ink,points:localReach(near)}],
      label:ids.map(id => waters[id].name).join(" · ")} : null;
    cache.set(key,result);
    return result;
  }

  function draw(parent, xy, detail, options = {}) {
    const {background = false,inset = false} = options;
    parent.replaceChildren();
    const ids = detail?.ids ?? [];
    const rivers = background ? [...mainRivers.filter(id => !ids.includes(id)),...ids] : ids;
    for (const id of rivers) {
      const {ink,paths,lake} = waters[id];
      add(parent,"path",{class:`history-water-line${ids.includes(id) ? " is-featured" : ""}${lake ? " is-lake" : ""}`,
        d:paths.map(line => path(line,xy)+(lake ? "Z" : "")).join(""),stroke:ink,[inset ? "data-inset-water" : "data-history-water"]:id});
    }
    return window.makePreQinWaterMotion(add(parent,"g",{class:"history-water-motion"}),xy,inset ? .64 : 1);
  }

  function mark(parent,{xy,width,height},event,detail,occupied) {
    if (!detail?.near) return;
    const [x,y] = xy(event.point), [rx,ry] = xy(detail.near);
    if (rx < 17 || rx > width-17 || ry < 24 || ry > height-36) return;
    const distance = Math.hypot(x-rx,y-ry);
    if (distance > 11) {
      add(parent,"path",{class:"history-water-link",d:`M${x} ${y}L${rx} ${ry}`});
    }
    add(parent,"circle",{class:"history-water-near",cx:rx,cy:ry,r:distance > 11 ? 4 : 8});
    const name = waters[detail.ids[0]].name;
    const w = name.length*13+5;
    const candidates = [[rx-w-17,ry+21],[rx+17,ry+21],[rx-w-18,ry-13],[rx+17,ry-13],[rx-w/2,ry+36]];
    const box = candidates.find(([l,b]) => l>26 && l+w<width-37 && b>36 && b<height-51 &&
      !(x>l-17 && x<l+w+17 && y>b-26 && y<b+16) &&
      !occupied.some(([from,top,to,bottom]) => l<to && l+w>from && b-14<bottom && b+4>top));
    if (!box) return;
    add(parent,"text",{class:"history-water-name",x:box[0],y:box[1]},name);
    return [box[0]-3,box[1]-14,box[0]+w,box[1]+5];
  }

  function summary(detail,cue,comparing) {
    const panel = document.getElementById("history-water-note");
    panel.hidden = !detail;
    if (!detail) return;
    panel.classList.toggle("is-current",cue === detail.cue && !comparing);
    document.getElementById("history-water-name").textContent = detail.label;
    document.getElementById("history-water-text").textContent = detail.note;
    const credit = document.getElementById("history-water-source");
    credit.hidden = !detail.source;
    if (detail.source) {
      credit.href = detail.source[1];
      credit.title = detail.source[0];
    }
  }

  return {context,draw,mark,summary};
};
