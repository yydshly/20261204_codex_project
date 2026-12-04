(() => {
  const overview = document.querySelector("[data-voice-guide]");
  const page = overview.dataset.voiceGuide;
  const isChina = page === "china";
  const entries = isChina ? chineseArmies : historyAtlas.entries;
  const textByCase = caseClassroom[page];
  const library = typeof caseClassroomAudio === "undefined" ? {} : caseClassroomAudio;
  const clips = library.clips ?? {};
  const labels = ["背景", "例子与原因", "一句话总结"];
  const targets = new Map(entries.map(entry => {
    const id = `${isChina ? "army" : "case"}-${entry.id}`;
    const steps = textByCase[entry.id].slice(0, 3);
    return [entry.id, { id, title: entry.name, steps, clip: clips[`${page}-classroom-${entry.id}`] }];
  }));

  const dock = document.createElement("aside");
  dock.className = "case-narration-dock";
  dock.hidden = true;
  dock.tabIndex = -1;
  dock.setAttribute("aria-labelledby", "case-narration-title");
  dock.innerHTML = `
    <header class="case-narration-dock-header">
      <div><strong id="case-narration-title"></strong><p data-case-state role="status"></p><p data-case-provider></p></div>
      <button type="button" class="plain-button" data-case-close>关闭讲解</button>
    </header>
    <div class="case-narration-steps" role="group" aria-label="跳到讲解部分">
      ${labels.map((label, index) => `<button type="button" data-case-step="${index}">${label}</button>`).join("")}
    </div>
    <p class="case-narration-text" data-case-text></p>
    <p class="case-narration-upcoming" data-case-upcoming hidden></p>
    <audio controls preload="none" aria-label="案例讲解播放器" data-case-player></audio>
    <div class="case-narration-options">
      <button type="button" class="plain-button" data-case-prev>上一例</button>
      <button type="button" class="plain-button" data-case-next>下一例</button>
      <a data-case-locate>回到正文</a>
      <label><input type="checkbox" data-case-follow checked> 跟随正文</label>
      <label><input type="checkbox" data-case-auto> 接着讲下一例</label>
    </div>`;
  document.body.append(dock);

  const title = dock.querySelector("#case-narration-title");
  const status = dock.querySelector("[data-case-state]");
  const provider = dock.querySelector("[data-case-provider]");
  const upcomingLabel = dock.querySelector("[data-case-upcoming]");
  const transcript = dock.querySelector("[data-case-text]");
  const audio = dock.querySelector("[data-case-player]");
  const transitionAudio = library.transition ? new Audio(`assets/voice-guide/${library.transition.file}`) : null;
  const stepButtons = Array.from(dock.querySelectorAll("[data-case-step]"));
  const follow = dock.querySelector("[data-case-follow]");
  const autoplay = dock.querySelector("[data-case-auto]");
  const locate = dock.querySelector("[data-case-locate]");
  const previous = dock.querySelector("[data-case-prev]");
  const next = dock.querySelector("[data-case-next]");
  const overviewAudio = overview.querySelector("[data-guide-audio]");
  const caseVideo = document.querySelector("[data-case-video]");
  const startFeedback = overview.querySelector("[data-narration-start-feedback]");
  let current = null;
  let currentStep = -1;
  let highlighted = null;
  let origin = null;
  let audioLoad = null;
  let audioUrl = null;
  let transitioningFrom = null;

  function visibleCases() {
    return Array.from(document.querySelectorAll("[data-narration-case]"))
      .filter(card => !card.closest("[hidden]"))
      .map(card => targets.get(card.dataset.narrationCase))
      .filter(item => item?.clip);
  }

  function neighbor(offset) {
    const visible = visibleCases();
    const index = visible.indexOf(current);
    return index >= 0 ? visible[index + offset] : undefined;
  }

  function updateQueue() {
    const nextCase = neighbor(1);
    previous.disabled = !neighbor(-1);
    next.disabled = !nextCase;
    const queued = autoplay.checked && nextCase;
    upcomingLabel.hidden = !queued;
    upcomingLabel.textContent = queued ? `下一例 · ${queued.title}` : "";
    if (transitioningFrom && queued) status.textContent = `接下来 · ${queued.title}`;
    if (transitioningFrom && !queued) finishTransition();
  }

  function stopTransition() {
    transitioningFrom = null;
    transitionAudio?.pause();
  }

  function finishTransition() {
    if (!transitioningFrom) return;
    stopTransition();
    const upcoming = autoplay.checked && neighbor(1);
    if (upcoming) startCase(upcoming);
    else if (current) status.textContent = "本例讲解已结束";
  }

  function queueNextCase() {
    const upcoming = autoplay.checked && neighbor(1);
    if (!upcoming) {
      if (current) status.textContent = "本例讲解已结束";
      return;
    }
    if (!transitionAudio) {
      startCase(upcoming);
      return;
    }
    transitioningFrom = current;
    status.textContent = `接下来 · ${upcoming.title}`;
    transitionAudio.currentTime = 0;
    const from = current;
    transitionAudio.play().catch(() => {
      if (transitioningFrom === from) finishTransition();
    });
  }

  function highlightStep(index, scroll) {
    const card = document.getElementById(current.id);
    const target = card && !card.closest("[hidden]") ? card.querySelector(`[data-narration-step="${index}"]`) : null;
    if (target !== highlighted) {
      highlighted?.classList.remove("narration-focus");
      highlighted = target;
      highlighted?.classList.add("narration-focus");
    }
    if (!scroll || !target) return false;
    if (card.matches("details")) card.open = true;
    target.scrollIntoView({ block: "start" });
    return true;
  }

  function showStep(index, scroll) {
    currentStep = index;
    status.textContent = `第 ${index + 1} / ${current.steps.length} 段 · ${labels[index]}`;
    transcript.textContent = current.steps[index];
    stepButtons.forEach((button, step) => button.setAttribute("aria-pressed", String(step === index)));
    highlightStep(index, scroll);
  }

  function synchronize() {
    if (!current) return;
    const milliseconds = audio.currentTime * 1000;
    const index = current.clip.starts.reduce((active, start, step) => milliseconds >= start ? step : active, 0);
    if (index !== currentStep) {
      showStep(index, follow.checked && !audio.paused);
    } else if (!highlighted?.isConnected) {
      highlightStep(index, false);
    }
  }

  function stopPlayback() {
    stopTransition();
    audio.pause();
    audioLoad?.abort();
    audioLoad = null;
    audio.removeAttribute("src");
    audio.load();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    audioUrl = null;
  }

  async function loadCaseAudio(item) {
    const request = new AbortController();
    audioLoad = request;
    let source = `assets/voice-guide/${item.clip.file}`;
    try {
      if (location.protocol === "http:" || location.protocol === "https:") {
        const response = await fetch(source, { signal: request.signal });
        if (!response.ok) throw new Error("Audio request failed");
        const blob = await response.blob();
        if (request.signal.aborted) return;
        audioUrl = URL.createObjectURL(blob);
        source = audioUrl;
      }
      audio.src = source;
      stepButtons.forEach(button => { button.disabled = false; });
      if (caseVideo && !caseVideo.paused) return;
      await audio.play().catch(() => {
        if (!request.signal.aborted && !audio.error) status.textContent = "点击播放器继续讲解";
      });
    } catch {
      if (!request.signal.aborted) status.textContent = "音频加载失败，请重试或改听其他案例";
    }
  }

  function startCase(item, moveFocus = false) {
    if (!item?.clip) return;
    caseVideo?.pause();
    overviewAudio.pause();
    stopPlayback();
    current = item;
    dock.hidden = false;
    document.body.classList.add("case-narration-open");
    title.textContent = item.title;
    provider.textContent = item.clip.provider === "Windows" ? "本机普通话 · 临时语音" : "MiniMax 普通话";
    audio.setAttribute("aria-label", `${item.title}讲解播放器`);
    locate.href = `#${item.id}`;
    stepButtons.forEach(button => { button.disabled = true; });
    updateQueue();
    showStep(0, follow.checked);
    if (moveFocus) dock.focus({ preventScroll: true });
    loadCaseAudio(item);
  }

  function closeDock() {
    stopPlayback();
    dock.hidden = true;
    document.body.classList.remove("case-narration-open");
    highlighted?.classList.remove("narration-focus");
    highlighted = null;
    current = null;
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-narrate], [data-start-narration]");
    if (!trigger) return;

    origin = trigger;
    if (trigger.hasAttribute("data-start-narration")) {
      const first = visibleCases()[0];
      startFeedback.hidden = Boolean(first);
      if (!first) {
        startFeedback.textContent = "当前结果没有可播放的案例。可以调整筛选条件。";
        return;
      }
      autoplay.checked = true;
      startCase(first, true);
      return;
    }

    const item = targets.get(trigger.closest("[data-narration-case]").dataset.narrationCase);
    if (item?.clip) {
      autoplay.checked = false;
      startCase(item, true);
    } else {
      trigger.textContent = "本例音频暂不可用";
    }
  });

  audio.addEventListener("play", () => {
    caseVideo?.pause();
    stopTransition();
    overviewAudio.pause();
  });
  overviewAudio.addEventListener("play", () => {
    caseVideo?.pause();
    stopTransition();
    audio.pause();
  });
  caseVideo?.addEventListener("play", () => {
    stopTransition();
    audio.pause();
    overviewAudio.pause();
  });
  audio.addEventListener("timeupdate", synchronize);
  audio.addEventListener("seeked", synchronize);
  audio.addEventListener("ended", queueNextCase);
  transitionAudio?.addEventListener("ended", finishTransition);
  transitionAudio?.addEventListener("error", finishTransition);
  document.addEventListener("timelinecaseschange", updateQueue);
  function updateUnavailableAudio() {
    for (const card of document.querySelectorAll("[data-narration-case]")) {
      const button = card.querySelector("[data-narrate]");
      if (button && !targets.get(card.dataset.narrationCase)?.clip) {
        button.disabled = true;
        button.textContent = "语音待补";
        button.removeAttribute("aria-label");
      }
    }
  }
  updateUnavailableAudio();
  document.addEventListener("timelinecaseschange", updateUnavailableAudio);
  autoplay.addEventListener("change", updateQueue);
  audio.addEventListener("error", () => {
    if (current) status.textContent = "音频加载失败，请重试或改听其他案例";
  });
  follow.addEventListener("change", () => {
    if (follow.checked && current) highlightStep(currentStep, true);
  });
  locate.addEventListener("click", event => {
    if (current && highlightStep(currentStep, true)) event.preventDefault();
  });
  previous.addEventListener("click", () => startCase(neighbor(-1)));
  next.addEventListener("click", () => startCase(neighbor(1)));
  stepButtons.forEach((button, index) => button.addEventListener("click", () => {
    if (!current) return;
    stopTransition();
    audio.currentTime = current.clip.starts[index] / 1000;
    showStep(index, follow.checked);
  }));
  dock.querySelector("[data-case-close]").addEventListener("click", closeDock);
})();
