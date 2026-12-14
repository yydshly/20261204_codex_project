import {voicePlayer} from "./series-audio.mjs?v=tour-range-1";
import {voiceKey, voiceTiming} from "./series-voice.mjs";

function subtitlePhrases(cues) {
  return cues.flatMap(cue => {
    const phrases = [];
    for (const part of cue.text.match(/[^，。；：！？、]+[，。；：！？、]*/gu) || [cue.text]) {
      const last = phrases.length - 1;
      if (last >= 0 && phrases[last].length + part.length <= 36) phrases[last] += part;
      else phrases.push(part);
    }
    let end = cue.start;
    return phrases.map(text => {
      const start = end;
      end += (cue.end - cue.start) * text.length / cue.text.length;
      return {...cue, text, start, end};
    });
  });
}

export function guideSpeech({main, branches, complete, preview, quick}, {onFrame, onNext, onCue, onState, onError, onComplete, media}) {
  let guide, archive, episodes;
  function setStoryAudio({main,branches,complete}) {
    if (episodes) return;
    guide = voiceTiming(main,"spine-voice");
    archive = voiceTiming(branches,"voice");
    episodes = voiceTiming(complete,"episode-voice");
  }
  if (complete) setStoryAudio({main,branches,complete});
  const summary = preview && voiceTiming(preview,"preview-voice");
  const highlights = quick && voiceTiming(quick,"quick-voice");
  const player = voicePlayer(finish, fail, media, {stream:true});
  const subtitles = new WeakMap();
  const bookmarks = new WeakMap();
  let steps = [], index = -1, running = false, loading = false, handle = 0, version = 0;
  let previousCue, pendingNext, elapsed = null;
  const matches = (step, row) => row && (!step.shot.spoken ||
    (step.shot.spoken.length === row.cues.length &&
      step.shot.spoken.every((line,i)=>line.text === row.cues[i].text && line.kind === row.cues[i].kind)));
  const recording = step => {
    const key = voiceKey(step.voiceKey, step.voiceShot);
    const row = step.kind === "summary" ? (highlights?.shots.get(key) || summary?.shots.get(key)) :
      step.onBranch && !step.shot.mainVoice ? episodes?.shots.get(key) : guide?.shots.get(key);
    if (matches(step,row)) return row;
    if (step.onBranch && !step.shot.spoken) return archive?.shots.get(voiceKey(step.voiceKey,step.shot.originalOrder));
    return undefined;
  };
  const episodeReady = frames => frames?.length > 0 && frames.every(({unit, shot, order}) => {
    const track = shot.mainVoice ? guide : episodes;
    return matches({shot}, track?.shots.get(voiceKey(unit.key, order)));
  });

  function enterFrame(step) {
    onFrame(step);
    if (index !== steps.length - 1) return;
    const upcoming = onNext?.(step);
    function append(frames) {
      if (!frames?.length) return;
      steps = steps.concat(frames);
      const first = recording(frames[0]);
      if (first && first.track !== recording(step).track) player.warm(first.track).catch(() => {});
    }
    if (!upcoming?.then) {
      append(upcoming);
      return;
    }
    const request = version;
    pendingNext = upcoming.then(frames => {
      if (request === version) append(frames);
    }).catch(error => {
      if (request === version) fail(error);
    }).finally(() => {
      if (request === version) pendingNext = undefined;
    });
  }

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
    const previous = elapsed;
    elapsed = Math.max(0, time - limit);
    // Story actions accumulate as the narration advances. Rebuild this frame
    // on a backward seek, without queueing the next story a second time.
    if (step.onBranch && time >= limit && previous != null && previous - elapsed > 120) {
      previousCue = undefined;
      onFrame(step);
    }
    if (step.shot.shortSubtitles && !subtitles.has(row)) subtitles.set(row, subtitlePhrases(row.cues));
    const cue = (subtitles.get(row) || row.cues).find(item => elapsed >= item.start && elapsed < item.end);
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
        finish();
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
      enterFrame(next);
      if (time < after.track.start + after.start) break;
    }
    handle = requestAnimationFrame(update);
  }

  async function finish() {
    if (!running) return;
    if (pendingNext) {
      const request = version;
      // A seek can reach the boundary before the next episode's script arrives.
      // Hold the audio here so the next narration never precedes its map.
      player.pause();
      loading = true;
      onState(true);
      await pendingNext;
      if (request !== version || !running) return;
    }
    const next = steps[index + 1];
    if (next) start(steps, next);
    else {
      elapsed = recording(steps[index]).length;
      pause();
      onComplete?.(steps);
    }
  }

  async function start(list, step, resume = false, fromCue) {
    const pausedAt = resume ? (steps[index] === step ? elapsed ?? 0 : bookmarks.get(step) ?? 0) : 0;
    bookmarks.delete(step);
    const request = ++version;
    pendingNext = undefined;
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
    const offset = row.cues.find(cue => cue.text === fromCue)?.start ?? (pausedAt < row.length - 12 ? pausedAt : 0);
    previousCue = undefined;
    elapsed = offset;
    running = true;
    loading = true;
    onState(true);
    onCue(null);
    enterFrame(step);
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
    elapsed: step => steps[index] === step ? elapsed : bookmarks.get(step) ?? null,
    remember(step) {
      if (steps[index] === step && elapsed > 0 && elapsed < recording(step)?.length - 12) {
        bookmarks.set(step,elapsed);
      }
    },
    isCurrent: step => steps[index] === step,
    recording, episodeReady, setStoryAudio,
    hasEpisode: id => episodes?.shots.has(voiceKey(id,0)) || guide?.shots.has(voiceKey(id,0)),
    complete: step => episodes?.shots.has(voiceKey(step.voiceKey, 0)),
  };
}
