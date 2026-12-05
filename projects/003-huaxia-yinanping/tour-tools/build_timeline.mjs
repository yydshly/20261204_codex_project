import fs from "node:fs/promises";
import { buildTimeline, PILOTS } from "../../../docs/003-huaxia-yinanping/yinanping/tour/timeline.mjs";

const folder = new URL("../../../docs/003-huaxia-yinanping/yinanping/data/tour/", import.meta.url);
const load = async name => JSON.parse(await fs.readFile(new URL(name,folder),"utf8"));
const [definition, narration] = await Promise.all([load("tour-scenes.json"),load("tour-audio.json")]);
const stories = Object.fromEntries(PILOTS.map(id => {
  const scene = definition.scenes.find(item=>item.story_id===id);
  const clock = buildTimeline(scene,narration.stories[id]);
  return [id,{duration:clock.duration,events:clock.events.map(({audio,...event})=>event)}];
}));
await fs.writeFile(new URL("tour-timelines.json",folder),JSON.stringify({stories},null,2)+"\n");
