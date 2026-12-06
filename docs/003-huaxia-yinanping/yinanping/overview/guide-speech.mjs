import {voicePlayer} from "./series-audio.mjs?v=tour-sound";
import {voiceKey, voiceTiming} from "./series-voice.mjs";

export function guideSpeech({main, branches, complete}, {onFrame, onCue, onState, onError, media}) {
  const guide = voiceTiming(main, "spine-voice");
  const archive = voiceTiming(branches, "voice");
  const episodes = voiceTiming(complete, "episode-voice");
  const player = voicePlayer(finish, fail, media);
  let steps = [], index = -1, running = false, loading = false, handle = 0, version = 0;
  let previousCue, elapsed = null;
  const matches = (step, row) => row && (!step.shot.spoken ||
    (step.shot.spoken.length === row.cues.length &&
      step.shot.spoken.every((line,i)=>line.text === row.cues[i].text && line.kind === row.cues[i].kind)));
  const recording = step => {
    const key = voiceKey(step.voiceKey, step.voiceShot);
    const row = step.onBranch ? episodes.shots.get(key) : guide.shots.get(key);
    if (matches(step,row)) return row;
    if (step.onBranch && !step.shot.spoken) return archive.shots.get(voiceKey(step.voiceKey,step.shot.originalOrder));
    return undefined;
  };

  function stopped() {
    running = false;
    loading = false;
    player.pause();
    cancelAnimationFrame(handle);
    onState(false);
  }

  function pause() {
    version++;
    stopped();
    onCue(null);
  }

  function fail(error) {
    pause();
    onError(error);
  }

  function sample(time) {
    const step = steps[index];
    const row = recording(step);
    const limit = row.track.start + row.start;
    elapsed = Math.max(0, time - limit);
    const cue = row.cues.find(item => elapsed >= item.start && elapsed < item.end);
    if (previousCue !== cue) {
      previousCue = cue;
      onCue(cue);
    }
    return elapsed >= row.length - 12;
  }

  function update() {
    if (!running) return;
    const time = player.time();
    while (sample(time)) {
      const next = steps[index + 1];
      if (!next) {
        pause();
        return;
      }
      const row = recording(steps[index]);
      const after = recording(next);
      if (!after || after.track !== row.track || after.start !== row.start + row.length) {
        start(steps, next);
        return;
      }
      index++;
      elapsed = 0;
      onFrame(next);
      if (time < after.track.start + after.start) break;
    }
    handle = requestAnimationFrame(update);
  }

  function finish() {
    if (!running) return;
    const next = steps[index + 1];
    if (next) start(steps, next);
    else pause();
  }

  async function start(list, step, resume = false) {
    const offset = resume && steps[index] === step ? elapsed ?? 0 : 0;
    const request = ++version;
    cancelAnimationFrame(handle);
    player.pause();
    steps = list;
    index = list.indexOf(step);
    const row = recording(step);
    if (!row || index < 0) {
      elapsed = null;
      pause();
      if (index >= 0) onFrame(step);
      return;
    }
    previousCue = undefined;
    elapsed = offset;
    running = true;
    loading = true;
    onState(true);
    onCue(null);
    onFrame(step);
    try {
      if (await player.start(row.track, row.start + Math.min(offset, row.length - 80)) && request === version) {
        loading = false;
        onState(true);
        handle = requestAnimationFrame(update);
        const upcoming = steps.slice(index + 1).map(recording).find(item => item && item.track !== row.track);
        if (upcoming) player.warm(upcoming.track).catch(() => {});
      }
    } catch (error) {
      if (request === version) fail(error);
    }
  }

  return {
    start, pause,
    active: () => running,
    loading: () => loading,
    warm: step => player.warm(recording(step)?.track),
    elapsed: step => steps[index] === step ? elapsed : null,
    isCurrent: step => steps[index] === step,
    recording,
    complete: step => episodes.shots.has(voiceKey(step.voiceKey, 0)),
  };
}
