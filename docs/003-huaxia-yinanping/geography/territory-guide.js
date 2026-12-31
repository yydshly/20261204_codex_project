(() => {
  function create({ sections, assets, onCue, onFrame, onExit }) {
    const byId = id => document.getElementById(`voice-guide-${id}`);
    const panel = document.getElementById("voice-guide");
    const audio = byId("audio");
    const play = byId("play");
    const previous = byId("prev");
    const next = byId("next");
    const status = byId("status");
    const step = byId("step");
    const frames = byId("frames");
    const caption = byId("caption");
    const glossary = byId("glossary");
    const transcript = byId("transcript");
    const resumeButton = byId("resume");
    const reading = caption.parentElement;
    const mapFocus = byId("map-focus");
    const mapCaption = byId("map-caption");
    const audioProgress = byId("audio-progress");
    const seek = byId("seek");
    const clock = byId("clock");
    const rate = byId("rate");
    const cues = sections.flatMap((section, sectionIndex) => section.cues.map(cue => ({ ...cue, sectionIndex })));
    const steps = sections.map((_, sectionIndex) => cues.flatMap((cue, index) => cue.sectionIndex === sectionIndex
      ? [new Option(`${cue.period} · ${cue.label}`, index)] : []));
    let active = false;
    let index = 0;
    let playing = false;
    let captionsOnly = false;
    let completed = false;
    let timer;
    let frameTick;
    let attempt = 0;
    let displayedSection = -1;
    let frameIndex = -1;
    let seekVersion = 0;
    let loadingSeek = false;
    let previewingSeek = false;
    let mediaObjectUrl;
    let checkpoint = readCheckpoint();
    let offeredCheckpoint;

    function readCheckpoint() {
      try {
        return JSON.parse(localStorage.getItem("territory-guide-progress"));
      } catch {
        return null;
      }
    }

    function remember() {
      const cue = cues[index];
      const asset = assets[cue.id];
      const seconds = audio.currentTime;
      if (!active || !asset || !Number.isFinite(seconds) || seconds < .2 || seconds >= asset.ms / 1000 || loadingSeek) return;
      checkpoint = { id: cue.id, file: asset.file, seconds };
      try {
        localStorage.setItem("territory-guide-progress", JSON.stringify(checkpoint));
      } catch {
        // Resuming within the current session still works without storage.
      }
    }

    function formatTime(seconds) {
      const whole = Math.floor(Math.max(0, seconds));
      return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
    }

    function updateClock(seconds) {
      const text = formatTime(seconds) + " / " + formatTime(Number(seek.max));
      if (clock.textContent !== text) {
        clock.textContent = text;
        seek.setAttribute("aria-valuetext", text);
      }
    }

    function syncSeek() {
      if (previewingSeek || loadingSeek || captionsOnly || !active) return;
      if (Number.isFinite(audio.duration) && audio.duration > 0) seek.max = audio.duration;
      seek.value = audio.currentTime;
      updateClock(audio.currentTime);
    }

    function setStatus(message = "") {
      status.textContent = message;
      status.hidden = !message;
    }

    function updatePlay() {
      play.textContent = completed ? "↺ 重听导览" : playing ? "Ⅱ 暂停" : "▶ 播放";
    }

    function pause() {
      if (playing) remember();
      playing = false;
      ++attempt;
      clearTimeout(timer);
      cancelAnimationFrame(frameTick);
      audio.pause();
      updatePlay();
    }

    function advance() {
      if (!active || !playing) return;
      if (index < cues.length - 1) select(index + 1, true);
      else {
        completed = true;
        pause();
        setStatus("导览结束，可以重听任意一幕。");
      }
    }

    function useCaptions() {
      captionsOnly = true;
      audioProgress.hidden = true;
      seek.disabled = true;
      seek.max = seek.value = 0;
      updateClock(0);
      setStatus("这段语音暂不可播，继续显示字幕。");
      if (playing) {
        clearTimeout(timer);
        timer = setTimeout(advance, Math.max(5000, [...caption.textContent].length * 235));
      }
    }

    function resume() {
      if (!active) return;
      if (completed) { select(0, true); return; }
      playing = true;
      updatePlay();
      if (loadingSeek) return;
      if (captionsOnly) { useCaptions(); return; }
      if (audio.ended) { advance(); return; }
      setStatus();
      const currentAttempt = ++attempt;
      audio.play().catch(error => {
        if (!active || !playing || currentAttempt !== attempt) return;
        if (error.name === "NotAllowedError") {
          pause();
          setStatus("点击播放开始听旁白。");
        } else useCaptions();
      });
    }

    function showFrame(position) {
      if (position === frameIndex) return;
      const cue = cues[index];
      const frame = cue.frames[position];
      if (!frame) return;
      frameIndex = position;
      byId("focus-name").textContent = frame.label;
      byId("focus-hint").textContent = frame.hint;
      mapCaption.textContent = frame.text || cue.text;
      mapCaption.scrollTop = 0;
      glossary.hidden = !frame.glossary?.length;
      glossary.replaceChildren(...(frame.glossary || []).map(({term,detail}) => {
        const row = document.createElement("div");
        const name = document.createElement("dt");
        const definition = document.createElement("dd");
        name.textContent = term;
        definition.textContent = detail;
        row.append(name, definition);
        return row;
      }));
      const [territory, change] = frame.territory || window.TERRITORY_GUIDE_CONTEXT[cue.id];
      byId("territory-state").textContent = territory;
      byId("territory-change").textContent = change;
      if (cue.segments) {
        caption.querySelector("[aria-current]")?.removeAttribute("aria-current");
        caption.children[position].setAttribute("aria-current", "true");
      }
      frames.querySelector('[aria-current]')?.removeAttribute('aria-current');
      frames.children[position]?.setAttribute('aria-current', 'step');
      onFrame(cue, position);
    }

    function syncFrame() {
      if (!active || captionsOnly || loadingSeek) return;
      syncSeek();
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audioProgress.value = audio.currentTime / audio.duration;
      }
      const position = cues[index].frames.findLastIndex(frame => frame.seconds <= audio.currentTime + 0.02);
      showFrame(position);
    }

    function followAudio() {
      if (!active || !playing || audio.paused || !cues[index].segments) return;
      syncFrame();
      frameTick = requestAnimationFrame(followAudio);
    }

    function setAudioSource(source) {
      audio.preload = source?.startsWith("blob:") ? "metadata" : "none";
      if (source) audio.src = source;
      else { audio.removeAttribute("src"); audio.load(); }
      audio.playbackRate = audio.defaultPlaybackRate;
      if (mediaObjectUrl) URL.revokeObjectURL(mediaObjectUrl);
      mediaObjectUrl = source?.startsWith("blob:") ? source : undefined;
    }

    function finishSeekWhenReady(seconds, version, reload = false) {
      const finish = () => {
        if (version !== seekVersion) return;
        audio.currentTime = Math.min(seconds, Number(seek.max));
        loadingSeek = false;
        syncSeek();
        if (playing) resume();
      };
      if (!reload && (audio.readyState >= 1 || seconds === 0)) finish();
      else {
        loadingSeek = true;
        audio.preload = "metadata";
        audio.addEventListener("loadedmetadata", finish, { once: true });
        audio.load();
      }
    }

    async function jumpToFrame(position, seconds = cues[index].frames[position].seconds) {
      const cue = cues[index];
      const version = ++seekVersion;
      clearTimeout(timer);
      showFrame(position);
      if (captionsOnly) {
        if (playing) useCaptions();
        return;
      }
      seek.value = seconds;
      updateClock(seconds);
      const ranges = audio.seekable;
      const available = Array.from({ length: ranges.length }, (_, i) => i)
        .some(i => ranges.start(i) <= seconds && seconds < ranges.end(i));
      if (mediaObjectUrl || location.protocol === "file:" || seconds === 0 || available) {
        finishSeekWhenReady(seconds, version);
        return;
      }

      // Some static servers serve the entire MP3 without HTTP range support.
      loadingSeek = true;
      audio.pause();
      try {
        const response = await fetch("guide-audio/" + assets[cue.id].file);
        if (!response.ok) throw new Error("Audio unavailable");
        const mp3 = await response.blob();
        if (version !== seekVersion) return;
        setAudioSource(URL.createObjectURL(mp3));
        finishSeekWhenReady(seconds, version, true);
      } catch {
        if (version !== seekVersion) return;
        loadingSeek = false;
        syncFrame();
        if (playing) resume();
        setStatus("这段音频暂时无法跳播，可以从当前位置继续听。");
      }
    }

    function renderFrames(cue) {
      frames.hidden = cue.frames.length <= 1;
      frames.replaceChildren(...(frames.hidden ? [] : cue.frames.map((frame, position) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = `${position + 1} · ${frame.label}`;
        button.addEventListener('click', () => jumpToFrame(position));
        return button;
      })));
      frameIndex = -1;
      showFrame(0);
    }

    function select(target, autoplay) {
      if (!active || !cues[target]) return;
      completed = false;
      pause();
      ++seekVersion;
      loadingSeek = false;
      previewingSeek = false;
      index = target;
      const cue = cues[index];
      const candidate = assets[cue.id];
      const asset = cue.segments && candidate?.frameMs?.length !== cue.segments.length ? undefined : candidate;
      captionsOnly = !asset;
      audioProgress.value = 0;
      audioProgress.hidden = captionsOnly;
      setAudioSource(asset ? "guide-audio/" + asset.file : undefined);
      seek.max = asset ? asset.ms / 1000 : 0;
      seek.value = 0;
      seek.disabled = captionsOnly;
      updateClock(0);
      byId("section").textContent = sections[cue.sectionIndex].title;
      byId("phase").textContent = cue.phase;
      byId("period").textContent = cue.period;
      byId("local-voice").hidden = asset?.provider !== "piper";
      byId("location").textContent = cue.label;
      if (cue.segments) {
        caption.replaceChildren(...cue.segments.map(({ text }) => {
          const span = document.createElement("span");
          span.textContent = text;
          return span;
        }));
      } else caption.textContent = cue.text;
      reading.scrollTop = 0;
      caption.scrollTop = 0;
      const mapNote = byId("map-note");
      mapNote.textContent = cue.mapNote || "";
      mapNote.hidden = !cue.mapNote;
      if (displayedSection !== cue.sectionIndex) {
        displayedSection = cue.sectionIndex;
        step.replaceChildren(...steps[cue.sectionIndex]);
      }
      step.value = String(index);
      byId("progress").textContent = `${index + 1} / ${cues.length}`;
      previous.disabled = index === 0;
      next.disabled = index === cues.length - 1;
      setStatus();
      if (captionsOnly) useCaptions();
      onCue(cue);
      renderFrames(cue);
      if (autoplay) resume();
    }

    audio.addEventListener("loadedmetadata", syncSeek);
    audio.addEventListener("timeupdate", syncFrame);
    audio.addEventListener("seeked", syncFrame);
    audio.addEventListener("playing", () => {
      cancelAnimationFrame(frameTick);
      followAudio();
    });

    audio.addEventListener("ended", () => {
      if (!active || !playing || captionsOnly) return;
      clearTimeout(timer);
      timer = setTimeout(advance, 420);
    });
    audio.addEventListener("error", () => {
      if (!active || captionsOnly) return;
      loadingSeek = false;
      useCaptions();
    });
    function toggle() { if (playing) pause(); else resume(); }

    seek.addEventListener("input", () => {
      previewingSeek = true;
      updateClock(Number(seek.value));
    });
    seek.addEventListener("change", () => {
      previewingSeek = false;
      const seconds = Number(seek.value);
      const frame = Math.max(0, cues[index].frames.findLastIndex(item => item.seconds <= seconds));
      jumpToFrame(frame, seconds);
    });
    seek.addEventListener("pointerup", () => {
      if (!previewingSeek) return;
      requestAnimationFrame(() => { previewingSeek = false; syncSeek(); });
    });
    seek.addEventListener("pointercancel", () => { previewingSeek = false; syncSeek(); });
    rate.addEventListener("change", () => {
      audio.defaultPlaybackRate = audio.playbackRate = Number(rate.value);
    });
    play.addEventListener("click", toggle);
    previous.addEventListener("click", () => select(index - 1, playing));
    next.addEventListener("click", () => select(index + 1, playing));
    step.addEventListener("change", () => select(Number(step.value), playing));
    byId("close").addEventListener("click", onExit);
    byId("restart").addEventListener("click", () => select(0, true));
    resumeButton.addEventListener("click", () => {
      if (!offeredCheckpoint) return;
      const { id, seconds } = offeredCheckpoint;
      const position = cues.findIndex(cue => cue.id === id);
      if (position < 0) return;
      select(position, false);
      const frame = Math.max(0, cues[position].frames.findLastIndex(item => item.seconds <= seconds));
      const seek = jumpToFrame(frame, seconds);
      resume();
      return seek;
    });
    transcript.addEventListener("click", () => {
      const expanded = transcript.getAttribute("aria-expanded") !== "true";
      transcript.setAttribute("aria-expanded", expanded);
      transcript.textContent = expanded ? "收起全文" : "查看全文";
      caption.classList.toggle("is-expanded", expanded);
    });

    return {
      open(chapterId, moment) {
        active = true;
        offeredCheckpoint = checkpoint;
        const asset = assets[offeredCheckpoint?.id];
        resumeButton.hidden = !asset || asset.file !== offeredCheckpoint.file ||
          !Number.isFinite(offeredCheckpoint.seconds) || offeredCheckpoint.seconds < 0 ||
          offeredCheckpoint.seconds >= asset.ms / 1000;
        panel.hidden = false;
        mapFocus.hidden = false;
        const position = cues.findIndex(cue => moment ? cue.id === moment.cueId : cue.chapter === chapterId);
        select(Math.max(0, position), !moment);
        if (moment && position >= 0) jumpToFrame(moment.frameIndex);
        byId("title").focus({ preventScroll: true });
      },
      close() {
        pause();
        active = false;
        ++seekVersion;
        loadingSeek = false;
        panel.hidden = true;
        mapFocus.hidden = true;
        setAudioSource(undefined);
      },
      goToChapters(chapterIds) {
        select(cues.findIndex(cue => chapterIds.includes(cue.chapter)), playing);
      },
      move(offset) { select(index + offset, playing); },
      toggle,
      pause,
      hold() {
        const wasPlaying = playing;
        pause();
        return () => { if (active && wasPlaying) resume(); };
      },
    };
  }

  window.TerritoryVoiceGuide = { create };
})();
