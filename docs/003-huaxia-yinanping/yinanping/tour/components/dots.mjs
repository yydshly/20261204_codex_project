import { clamp } from "../timeline.mjs";

// The supplied formation symbols visualize the scene. They do not tally people or ships.
export function dotLevel(module, key, progress) {
  const index = module.points.indexOf(key);
  return index < 0 ? null : 1 - clamp(progress * module.points.length - index);
}
