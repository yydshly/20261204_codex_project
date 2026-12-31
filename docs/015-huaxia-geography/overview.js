(() => {
  const { sections, cues, duration, clock } = window.TERRITORY_FILM;
  const movie = document.getElementById("movie");
  const start = document.getElementById("start");
  const openMap = document.getElementById("open-map");
  const directory = document.getElementById("sections");
  const articles = document.querySelectorAll("#reading article");
  const atlas = openMap.href.split("#")[0];
  const requested = Number(new URLSearchParams(location.search).get("t"));
  const initial = requested > 0 && requested < duration ? requested : 0;
  let section = -1;
  let cue = -1;

  // 年图切换比讲稿段落更频繁，按实际媒体时间分别定位，支持任意方向拖动。
  function sync(time) {
    // 解码器可能把 257.042 秒读为 257.041998，按剪辑表的毫秒精度对齐。
    const seconds = Math.round(time * 1000) / 1000;
    const current = sections.findLastIndex(([at]) => at <= seconds);
    if (current !== section) {
      section = current;
      const [, question, era] = sections[current];
      document.getElementById("question").textContent = question;
      document.getElementById("reading-label").textContent = era;
      document.getElementById("counter").textContent = String(current + 1).padStart(2, "0") + " / " + sections.length;
      articles.forEach((article, i) => { article.hidden = i !== current; });
      directory.querySelector("[aria-current]")?.removeAttribute("aria-current");
      const row = directory.children[current];
      row.firstChild.setAttribute("aria-current", "step");
      const viewport = directory.getBoundingClientRect();
      const bounds = row.getBoundingClientRect();
      if (bounds.top < viewport.top || bounds.bottom > viewport.bottom) {
        directory.scrollTop += bounds.top - viewport.top - (viewport.height - bounds.height) / 2;
      }
    }
    const index = cues.findLastIndex(([at]) => at <= seconds);
    const [, route, label] = cues[index];
    if (index !== cue) {
      cue = index;
      document.getElementById("cue").textContent = label;
      openMap.textContent = route.startsWith("guide/") ? "打开分镜 →" : "打开年图 →";
    }
    const position = Math.min(seconds, duration - .1);
    openMap.href = atlas + "?film=" + position + "#" + route;
  }

  function remember() {
    const seconds = Math.round(movie.currentTime * 1000) / 1000;
    const query = seconds > 0 && seconds < duration && !movie.ended ? "?t=" + seconds : "";
    history.replaceState(null, "", location.pathname + query);
  }

  function play() {
    movie.play().catch(() => {
      if (movie.error) document.getElementById("problem").hidden = false;
    });
  }
  sections.forEach(([at, question, era]) => {
    const row = document.createElement("li");
    const button = document.createElement("button");
    const time = document.createElement("time");
    time.dateTime = "PT" + at + "S";
    time.textContent = clock(at);
    button.type = "button";
    button.title = question;
    button.append(time, era);
    button.addEventListener("click", () => {
      movie.currentTime = at;
      sync(at);
      remember();
      play();
      if (movie.getBoundingClientRect().top < 0) movie.scrollIntoView({ block: "start" });
    });
    row.append(button);
    directory.append(row);
  });

  sync(initial);
  if (initial) {
    movie.removeAttribute("poster");
    movie.currentTime = initial;
  } else {
    movie.controls = false;
    start.hidden = false;
  }
  start.addEventListener("click", play);
  function showControls() {
    movie.controls = true;
    if (document.activeElement === start) movie.focus({ preventScroll: true });
    start.hidden = true;
  }
  movie.addEventListener("play", showControls);
  movie.addEventListener("error", () => { document.getElementById("problem").hidden = false; });
  movie.addEventListener("timeupdate", () => sync(movie.currentTime));
  movie.addEventListener("seeking", () => { showControls(); sync(movie.currentTime); });
  movie.addEventListener("seeked", remember);
  movie.addEventListener("pause", remember);
  openMap.addEventListener("click", () => {
    movie.pause();
    sync(movie.currentTime);
    remember();
  });
  window.addEventListener("pagehide", () => movie.pause());
})();
