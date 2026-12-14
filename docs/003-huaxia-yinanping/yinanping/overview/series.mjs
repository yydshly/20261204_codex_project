import {buildSeries as build} from "./series-core.mjs";
import {loadDirectors} from "./episode-directors.mjs";

export {marks,statusText,evidenceText,bounds,offMap,yearText,summary,storyLink,frameAt} from "./series-core.mjs";

const directors = await loadDirectors();

export function buildSeries(definition,stops,scenes,catalog,voice,options) {
  return build(definition,stops,scenes,catalog,voice,{...options,directors});
}
