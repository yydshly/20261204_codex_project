import {sceneOrientation} from "./spine-context.mjs";

function markedPlaces(shot, scene) {
  const ids = shot.actions.flatMap(action => [
    ...(action.paths || []).flat(), ...(action.remaining || []).flat(),
    ...(action.places || []), ...(action.rings || []), ...(action.place ? [action.place] : []),
  ]);
  return [...new Set(ids)].map(id => scene?.places[id]).filter(place => place?.coords && !place.off_map);
}

export function orientShot({shot, scene, story, group, kind, order}) {
  if (shot.orientation) return shot.orientation;
  const places = markedPlaces(shot, scene);
  const names = places.filter(place => place.name).map(place => place.name);
  const region = [...new Set(names)].slice(0, 3).join(" · ");
  if (story) {
    const year = story.intro.split("，", 1)[0];
    const inScene = shot.narration.match(/^(?:约|前|约前)?\d{2,4}\s*年(?:\s*\d{1,2}\s*月(?:\s*\d{1,2}\s*日)?)?(?:前后|以后|期间)?/u)?.[0];
    const [when, area] = sceneOrientation[story.story_id]?.[order] || [
      inScene || (scene?.story_id ? "篇目年份 " + year : year), region || story.event_place.name,
    ];
    return {when, area};
  }
  if (group && (kind === "guide" || kind === "handoff")) {
    const {when, area} = group.context;
    return {when, area};
  }
  return null;
}

export function stageView({shot, scene, story, kind}, width, height) {
  const existing = {focus:shot.camera?.center, zoom:shot.camera?.zoom};
  if (!scene || !["guide","scene","handoff"].includes(kind) || !width || !height) return existing;
  if (story?.event_place.off_map || (existing.zoom || 0) > 12) return existing;

  const sites = shot.lensPlaces ? shot.lensPlaces.map(id => scene.places[id]) : markedPlaces(shot, scene);
  if (!sites.length && story?.event_place) sites.push(story.event_place);
  if (!sites.length) return existing;
  const min = [0,1].map(i => Math.min(...sites.map(place => place.coords[i])));
  const max = [0,1].map(i => Math.max(...sites.map(place => place.coords[i])));
  // The stage is taller on a phone. Compute a lens that keeps the route
  // endpoints visible in either orientation, including room for their names.
  const focus = min.map((edge, i) => (edge + max[i]) / 2);
  const cos = Math.cos(focus[1] * Math.PI / 180);
  const rail = shot.roomForEraRail && width < 550 ? 76 : 0;
  const ratio = Math.max(.65, (width - rail) / height);
  const chain = kind === "guide" || kind === "handoff";
  const floor = shot.lensSpan ?? (chain ? 9 : shot.physical_map ? 1.9 : 3.4);
  const span = Math.max(floor, (max[1]-min[1]) * 1.55, (max[0]-min[0]) * cos / ratio * 1.46);
  const halfLat = span / 2;
  const halfLon = halfLat * Math.max(.65, width / height) / cos;
  if (rail) {
    focus[0] += rail / width * halfLon;
    if (sites.length > 1) focus[1] += 42 / height * halfLat;
  }
  if (width < 550 && shot.mobileLensAnchor !== undefined) {
    focus[1] -= span * (.5 - shot.mobileLensAnchor);
  }
  return {focus, zoom:1, bounds:[
    focus[0] - halfLon, focus[1] - halfLat, focus[0] + halfLon, focus[1] + halfLat,
  ]};
}

function regionalScale(bounds,width,height) {
  const [west,south,east,north] = bounds;
  const cos = Math.cos((north + south) * Math.PI / 360);
  const margin = width < 500 ? 10 : 16;
  return Math.min((width - margin * 2) / ((east - west) * cos), (height - margin * 2) / (north - south));
}

export function regionalEntry(bounds,matrix,width,height) {
  if (!matrix?.a || !matrix.d || !width || !height) return null;
  return [(width / 2 - matrix.e) / matrix.a, (matrix.f - height / 2) / matrix.d,
    matrix.d / regionalScale(bounds,width,height)];
}

export function regionalViewport(bounds, view, width, height) {
  const [west, south, east, north] = bounds;
  const [lon, lat, factor] = view;
  const centreLon = (west + east) / 2;
  const centreLat = (north + south) / 2;
  const cos = Math.cos(centreLat * Math.PI / 180);
  const scale = regionalScale(bounds,width,height);
  return {
    factor,
    x: (centreLon - lon) * scale * cos * factor / width,
    y: (lat - centreLat) * scale * factor / height,
  };
}
