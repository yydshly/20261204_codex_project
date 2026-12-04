const guide = document.querySelector("[data-voice-guide]");
const guideTracks = voiceGuideData[guide.dataset.voiceGuide];
const guideClips = typeof voiceGuideAudio === "undefined" ? {} : voiceGuideAudio.clips;

guide.innerHTML = `
  <header class="voice-guide-heading">
    <h3 id="voice-guide-title">跟着语音读时间线</h3>
    <span>普通话</span>
  </header>
  <div class="voice-guide-start">
    <button class="button button-outline" type="button" data-start-narration>从当前时间线开始讲</button>
    <p>先听背景，再用一件具体的事讲清原因。总结之后，按当前时间线接着讲。</p>
    <p data-narration-start-feedback role="status" hidden></p>
  </div>
  <details class="voice-guide-overview">
    <summary>按年代听概览</summary>
  <div class="voice-guide-controls">
    <label class="select-field">
      <span class="visually-hidden">选择讲解段落</span>
      <select data-guide-track></select>
    </label>
    <a class="voice-guide-jump" data-guide-jump>查看对应时间线</a>
  </div>
  <div class="voice-guide-playback">
    <audio data-guide-audio controls preload="none" aria-label="语音导览播放器"></audio>
    <div>
      <p class="voice-guide-status" data-guide-status role="status"></p>
      <label class="voice-guide-continuous"><input type="checkbox" data-guide-auto> 连续播放</label>
    </div>
  </div>
  <details class="voice-guide-transcript">
    <summary>查看讲解文字</summary>
    <p data-guide-text></p>
  </details>
  </details>
`;

const guideSelect = guide.querySelector("[data-guide-track]");
const guideAudioElement = guide.querySelector("[data-guide-audio]");
const guideJump = guide.querySelector("[data-guide-jump]");
const guideStatus = guide.querySelector("[data-guide-status]");
const guideAuto = guide.querySelector("[data-guide-auto]");
const guideText = guide.querySelector("[data-guide-text]");

function guideDuration(milliseconds) {
  const seconds = Math.round(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function selectGuideTrack(index, continuePlaying = false) {
  const track = guideTracks[index];
  const clip = guideClips[track.id];
  guideSelect.selectedIndex = index;
  guideText.textContent = track.text;
  guideJump.href = track.anchor;

  guideAudioElement.pause();
  guideAudioElement.hidden = !clip;
  guideAudioElement.setAttribute("aria-label", `语音导览播放器：${track.title}`);
  guideAuto.disabled = !clip;
  if (!clip) {
    guideAudioElement.removeAttribute("src");
    guideAudioElement.load();
    guideStatus.textContent = "本段语音尚未生成，可以查看讲解文字。";
    return;
  }

  guideAudioElement.src = `assets/voice-guide/${clip.file}`;
  guideStatus.textContent = `第 ${index + 1} / ${guideTracks.length} 段 · ${guideDuration(clip.ms)}`;
  if (continuePlaying) {
    guideAudioElement.play().catch(() => {
      if (guideSelect.selectedIndex === index) guideStatus.textContent = "已切换下一段，点击播放继续。";
    });
  }
}

for (const track of guideTracks) {
  guideSelect.add(new Option(track.title, track.id));
}
guideSelect.addEventListener("change", () => selectGuideTrack(guideSelect.selectedIndex));
guideAudioElement.addEventListener("ended", () => {
  const next = guideSelect.selectedIndex + 1;
  if (guideAuto.checked && next < guideTracks.length) selectGuideTrack(next, true);
});
guideAudioElement.addEventListener("error", () => {
  guideStatus.textContent = "本段音频加载失败，可以查看讲解文字或选择其他段落。";
});

const initialGuideTrack = guideTracks.findIndex(track => track.anchor === window.location.hash);
selectGuideTrack(Math.max(initialGuideTrack, 0));
