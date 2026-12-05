export const SHOT = { camera: 1400, cut: 1000, text: 1700, light: 1200, route: 2000, break: 600, recede: 1500, shade: 1000, float: 800 };
export const PILOTS = ["guard-medieval-yashan", "emotion-hero-lin-juemin", "emotion-folk-she-guardian"];
export const clamp = x => Math.max(0, Math.min(1, x));
export const progress = (ms, start, end) => clamp((ms - start) / Math.max(1, end - start));
export const ease = t => t * t * (3 - 2 * t);

export function buildTimeline(scene, clips) {
  const events = [];
  let cursor = 0;
  function add(kind, length, details = {}) {
    events.push({ kind, start: cursor, end: cursor + length, ...details });
    cursor += length;
  }
  add("title", 2000);
  add("silhouette", 3000);
  add("background", clips.background.duration + 800, { audio: clips.background, speech: 300 });
  scene.shots.forEach((shot, index) => {
    const audio = clips[String(index + 1)];
    const voiced = audio.sentences.filter(line => line.voice);
    const floating = voiced.length ? Math.max(0, voiced[0].start + 300 - 800) : 0;
    const hold = voiced.length
      ? Math.max(voiced.at(-1).end + 300 + 1500, floating + 800 + 4000) : 0;
    const camera = Math.max(audio.duration + 800, hold);
    const tracks = shot.actions.map(action => {
      const start = action.type === "float" && action.voice ? floating : 0;
      const duration = action.type === "break"
        ? SHOT.break * Math.max(1, ...(action.paths || []).map(path => path.length - 1))
        : SHOT[action.type] || 0;
      return { start, end: Math.min(camera, start + duration) };
    });
    add("shot", camera, { index, audio, speech: 300, tracks });
  });
  add("outro", 3000);
  return { duration: cursor, events };
}

export function at(timeline, time) {
  const bounded = Math.min(Math.max(0, time), timeline.duration - 1);
  const frame = timeline.events.find(event => bounded < event.end);
  return { frame, offset: bounded - frame.start };
}

export function captionAt(frame, offset) {
  return frame.audio?.sentences.find(sentence => {
    const t = offset - frame.speech;
    return t >= sentence.start && t < sentence.end;
  });
}
